import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { VaultComponent } from "./vault.component";
import { DevVaultComponent } from "./dev-vault.component";

const routes: Routes = [
  {
    path: "",
    component: VaultComponent,
    data: { titleId: "vaults" },
  },
  {
    path: "dev",
    component: DevVaultComponent,
    data: { titleId: "vaults" },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VaultRoutingModule {}
