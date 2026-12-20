<?php

namespace App\Models;

class DarsiInscription extends BaseModel {
    protected static $table = 'darsi_inscriptions';

    protected static $fillable = [
        'mode',
        'type',
        'parentUserId',
        'childUserId',
        'prenom',
        'nom',
        'email',
        'telephone',
        'dateNaissance',
        'prenomParent',
        'ville',
        'matiere',
        'classeId',
        'scheduleId',
        'niveauNom',
        'remarque',
        'status',
    ];
}
