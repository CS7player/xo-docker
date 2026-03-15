import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: "", redirectTo: "welcome", pathMatch: 'full' },
    { path: "welcome", loadComponent: () => import("./welcome/welcome").then((m) => m.Welcome) },
    { path: "game-board", loadComponent: () => import("./game-board/game-board").then((m) => m.GameBoard) }
];
