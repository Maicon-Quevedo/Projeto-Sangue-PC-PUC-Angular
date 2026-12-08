import { Routes } from '@angular/router';
import { Chat } from './chat/chat';
import { ExibirDoadores } from './exibir-doadores/exibir-doadores';
import { LoginUsuario } from './login-usuario/login-usuario';
import { BolsasSangues } from './bolsas-sangues/bolsas-sangues';
import { DoadoresTipo } from './doadores-tipo/doadores-tipo';
import { Perfil } from './perfil/perfil';

export const routes: Routes = [
  { path: 'chat', component: Chat },
  { path: 'exibir-doadores', component: ExibirDoadores },
  { path: 'login-usuario', component: LoginUsuario },
  { path: 'bolsas-sangues', component: BolsasSangues },
  { path: 'doadores-tipo', component: DoadoresTipo },
  { path: 'perfil', component: Perfil },
  { path: '', redirectTo: 'login-usuario', pathMatch: 'full' }
];