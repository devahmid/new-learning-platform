import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DropdownModule } from 'primeng/dropdown';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ProgressBarModule } from 'primeng/progressbar';
import { AuthService } from '../auth/auth.service';
import { DarsiInscriptionService } from '../services/darsi-inscription.service';
import {
  DarsiChildContext,
  DarsiClasseOption,
  InscriptionMode,
  InscriptionType,
} from '../models/darsi-inscription.model';

@Component({
  selector: 'app-darsi-inscription',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    ButtonModule,
    InputTextModule,
    InputTextareaModule,
    DropdownModule,
    ToastModule,
    ProgressBarModule,
  ],
  providers: [MessageService],
  templateUrl: './darsi-inscription.component.html',
  styleUrl: './darsi-inscription.component.scss',
})
export class DarsiInscriptionComponent implements OnInit {
  step = 0;
  totalSteps = 5;
  mode: InscriptionMode = 'new';
  type: InscriptionType = 'enfant';
  isLoggedIn = false;
  loading = false;
  submitting = false;
  loginError = '';

  context: { parent: any; children: DarsiChildContext[] } | null = null;
  selectedChildId: number | null = null;
  classes: DarsiClasseOption[] = [];
  filteredClasses: DarsiClasseOption[] = [];
  selectedMatiere = '';
  selectedClasseId: number | null = null;
  selectedScheduleId: number | null = null;

  loginForm!: FormGroup;
  profileForm!: FormGroup;
  confirmForm!: FormGroup;

  phonePrefixes = [
    { label: '🇫🇷 +33', value: '+33' },
    { label: '🇧🇪 +32', value: '+32' },
    { label: '🇲🇦 +212', value: '+212' },
  ];

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private darsiService: DarsiInscriptionService,
    private router: Router,
    private toast: MessageService
  ) {}

  ngOnInit(): void {
    this.buildForms();
    this.loadClasses();
    this.auth.getCurrentUser().subscribe((user) => {
      this.isLoggedIn = !!user && user.type === 'parent';
      if (this.isLoggedIn) {
        this.mode = 'renewal';
        this.step = 2;
        this.loadContext();
      }
    });
  }

  private buildForms(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
    });

    this.profileForm = this.fb.group({
      prenom: ['', Validators.required],
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telPrefix: ['+33'],
      telephone: ['', Validators.required],
      dateNaissance: [''],
      prenomParent: [''],
      ville: [''],
    });

    this.confirmForm = this.fb.group({
      remarque: [''],
    });
  }

  get progress(): number {
    return Math.round(((this.step + 1) / (this.totalSteps + 1)) * 100);
  }

  chooseMode(mode: InscriptionMode): void {
    this.mode = mode;
    if (mode === 'renewal') {
      this.step = this.isLoggedIn ? 2 : 1;
      if (this.isLoggedIn) this.loadContext();
    } else {
      this.step = 2;
    }
  }

  login(): void {
    if (this.loginForm.invalid) return;
    this.loading = true;
    this.loginError = '';
    this.auth.login(this.loginForm.value).subscribe({
      next: () => {
        this.loading = false;
        this.isLoggedIn = true;
        this.mode = 'renewal';
        this.step = 2;
        this.loadContext();
      },
      error: () => {
        this.loading = false;
        this.loginError = 'Email ou mot de passe incorrect.';
      },
    });
  }

  loadContext(): void {
    this.loading = true;
    this.darsiService.getMyContext().subscribe({
      next: (ctx) => {
        this.context = ctx;
        this.loading = false;
        this.profileForm.patchValue({
          prenom: ctx.parent.firstName,
          nom: ctx.parent.lastName,
          email: ctx.parent.email,
          telephone: ctx.parent.phoneNumber || '',
        });
        if (ctx.children.length === 1) {
          this.selectChild(ctx.children[0].id);
        }
      },
      error: () => {
        this.loading = false;
        this.toast.add({
          severity: 'error',
          summary: 'Erreur',
          detail: 'Impossible de charger vos informations.',
        });
      },
    });
  }

  loadClasses(): void {
    this.darsiService.getOptions().subscribe({
      next: (list) => (this.classes = list.filter((c) => !c.complet)),
      error: () =>
        this.toast.add({
          severity: 'warn',
          summary: 'Classes',
          detail: 'Impossible de charger les classes.',
        }),
    });
  }

  selectType(t: InscriptionType): void {
    this.type = t;
  }

  selectChild(id: number): void {
    this.selectedChildId = id;
    const child = this.context?.children.find((c) => c.id === id);
    if (child) {
      this.profileForm.patchValue({
        prenom: child.firstName,
        nom: child.lastName,
        dateNaissance: child.dateOfBirth?.split('T')[0] || child.dateOfBirth || '',
      });
    }
  }

  validateProfileStep(): boolean {
    if (this.mode === 'renewal') {
      if (this.type === 'enfant' && !this.selectedChildId) {
        this.toast.add({
          severity: 'warn',
          summary: 'Enfant',
          detail: 'Sélectionnez un enfant.',
        });
        return false;
      }
      return true;
    }
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return false;
    }
    return true;
  }

  selectMatiere(m: string): void {
    this.selectedMatiere = m;
    const q = m.toLowerCase();
    this.filteredClasses = this.classes.filter((c) => {
      const text = `${c.name} ${c.description || ''}`.toLowerCase();
      const cats = (c.categories || []).map((x) => (x.name || '').toLowerCase()).join(' ');
      const hay = `${text} ${cats}`;
      if (q === 'arabe') return hay.includes('arabe') || hay.includes('arab');
      if (q === 'croyance') return hay.includes('croyance') || hay.includes('aqida') || hay.includes('aqid');
      return true;
    });
    if (this.filteredClasses.length === 0) this.filteredClasses = [...this.classes];
  }

  selectClasse(id: number): void {
    this.selectedClasseId = id;
    this.selectedScheduleId = null;
  }

  selectSchedule(id: number): void {
    this.selectedScheduleId = id;
  }

  get selectedClasse(): DarsiClasseOption | undefined {
    return this.classes.find((c) => c.id === this.selectedClasseId);
  }

  get selectedScheduleLabel(): string {
    const cl = this.selectedClasse;
    const s = cl?.schedules?.find((x) => x.id === this.selectedScheduleId);
    return s ? `${s.day} · ${s.startHour}–${s.endHour}` : '—';
  }

  next(): void {
    if (this.step === 2 && !this.validateProfileStep()) return;
    if (this.step === 3 && !this.selectedMatiere) {
      this.toast.add({ severity: 'warn', summary: 'Section', detail: 'Choisissez une section.' });
      return;
    }
    if (this.step === 4 && (!this.selectedClasseId || !this.selectedScheduleId)) {
      this.toast.add({ severity: 'warn', summary: 'Créneau', detail: 'Choisissez une classe et un créneau.' });
      return;
    }
    this.step++;
  }

  back(): void {
    if (this.step === 0) return;
    if (this.step === 2 && this.isLoggedIn) {
      this.step = 0;
      return;
    }
    if (this.step === 2 && this.mode === 'new') {
      this.step = 0;
      return;
    }
    this.step--;
  }

  submit(): void {
    const pf = this.profileForm.value;
    const parent = this.context?.parent;
    const tel = `${pf.telPrefix || '+33'} ${pf.telephone}`.trim();
    const payload = {
      mode: this.mode,
      type: this.type,
      childUserId: this.mode === 'renewal' && this.type === 'enfant' ? this.selectedChildId : null,
      prenom: pf.prenom,
      nom: pf.nom,
      email: pf.email || parent?.email || '',
      telephone: tel || parent?.phoneNumber || '',
      dateNaissance: pf.dateNaissance || undefined,
      prenomParent: pf.prenomParent || parent?.firstName || undefined,
      ville: pf.ville || undefined,
      matiere: this.selectedMatiere,
      classeId: this.selectedClasseId!,
      scheduleId: this.selectedScheduleId,
      niveauNom: this.selectedClasse?.name,
      remarque: this.confirmForm.value.remarque || undefined,
    };

    this.submitting = true;
    this.darsiService.submit(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.step = 6;
      },
      error: (err) => {
        this.submitting = false;
        this.toast.add({
          severity: 'error',
          summary: 'Erreur',
          detail: err?.error?.message || 'Envoi impossible. Réessayez.',
        });
      },
    });
  }

  goToPlatform(): void {
    this.router.navigate(['/matières']);
  }
}
