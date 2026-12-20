<?php

namespace App\Controllers;

use App\Models\Classe;
use App\Models\DarsiInscription;
use App\Models\User;
use App\Utils\JWT;
use App\Utils\Response;

class DarsiInscriptionController {

    /**
     * Contexte pour un parent déjà inscrit (connecté).
     */
    public function me() {
        $currentUser = JWT::requireAuth();
        $user = User::find($currentUser['id']);

        if (!$user || $user->type !== 'parent') {
            Response::forbidden('Seuls les parents connectés peuvent accéder à cette ressource');
        }

        $children = array_map(function ($child) {
            $data = $child->toArray();
            $data['childProfile'] = $this->getChildProfile($child->id);
            return $data;
        }, $user->children());

        Response::json([
            'parent' => $user->toArray(),
            'children' => $children,
        ], 200);
    }

    /**
     * Classes et créneaux disponibles pour le formulaire (public).
     */
    public function options() {
        $classes = Classe::all();
        $result = [];

        foreach ($classes as $classe) {
            if (isset($classe->isActive) && !$classe->isActive) {
                continue;
            }
            $arr = $classe->toArray();
            $studentCount = count($arr['students'] ?? []);
            $capacity = (int)($arr['capacity'] ?? 0);
            $arr['placesRestantes'] = $capacity > 0 ? max(0, $capacity - $studentCount) : null;
            $arr['complet'] = $capacity > 0 && $studentCount >= $capacity;
            $result[] = $arr;
        }

        Response::json($result, 200);
    }

    /**
     * Soumettre une inscription (nouveau ou renouvellement).
     */
    public function submit() {
        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data) {
            Response::badRequest('Données JSON invalides');
        }

        $currentUser = JWT::getCurrentUser();
        $mode = ($currentUser && ($data['mode'] ?? '') === 'renewal') ? 'renewal' : 'new';

        if ($mode === 'renewal') {
            if (!$currentUser || $currentUser['type'] !== 'parent') {
                Response::forbidden('Connexion parent requise pour un renouvellement');
            }
        } else {
            $required = ['type', 'prenom', 'nom', 'email', 'telephone'];
            foreach ($required as $field) {
                if (empty(trim((string)($data[$field] ?? '')))) {
                    Response::badRequest("Le champ {$field} est obligatoire");
                }
            }
            if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
                Response::badRequest('Adresse email invalide');
            }
        }

        if (empty($data['classeId'])) {
            Response::badRequest('Veuillez choisir une classe');
        }

        $classe = Classe::find((int)$data['classeId']);
        if (!$classe) {
            Response::badRequest('Classe introuvable');
        }

        $inscription = new DarsiInscription([
            'mode' => $mode,
            'type' => $data['type'] ?? 'enfant',
            'parentUserId' => $mode === 'renewal' ? $currentUser['id'] : null,
            'childUserId' => !empty($data['childUserId']) ? (int)$data['childUserId'] : null,
            'prenom' => trim($data['prenom'] ?? ''),
            'nom' => trim($data['nom'] ?? ''),
            'email' => trim($data['email'] ?? ''),
            'telephone' => trim($data['telephone'] ?? ''),
            'dateNaissance' => $data['dateNaissance'] ?? null,
            'prenomParent' => trim($data['prenomParent'] ?? '') ?: null,
            'ville' => trim($data['ville'] ?? '') ?: null,
            'matiere' => $data['matiere'] ?? null,
            'classeId' => (int)$data['classeId'],
            'scheduleId' => !empty($data['scheduleId']) ? (int)$data['scheduleId'] : null,
            'niveauNom' => $data['niveauNom'] ?? ($classe->name ?? null),
            'remarque' => trim($data['remarque'] ?? '') ?: null,
            'status' => 'pending',
        ]);

        if ($mode === 'renewal' && !empty($data['childUserId'])) {
            $child = User::find((int)$data['childUserId']);
            if (!$child || (int)$child->parentId !== (int)$currentUser['id']) {
                Response::forbidden('Enfant non autorisé');
            }
            $inscription->prenom = $child->firstName;
            $inscription->nom = $child->lastName;
            $inscription->dateNaissance = $child->dateOfBirth;
        }

        if (!$inscription->save()) {
            Response::error('Erreur lors de l\'enregistrement', 500);
        }

        Response::created([
            'id' => $inscription->id,
            'mode' => $mode,
            'status' => 'pending',
        ], 'Inscription enregistrée avec succès');
    }

    private function getChildProfile($userId) {
        try {
            $db = \DatabaseConfig::getInstance()->getConnection();
            $stmt = $db->prepare('SELECT * FROM child_profiles WHERE userId = ? LIMIT 1');
            $stmt->execute([$userId]);
            $row = $stmt->fetch(\PDO::FETCH_ASSOC);
            return $row ?: null;
        } catch (\Exception $e) {
            return null;
        }
    }
}
