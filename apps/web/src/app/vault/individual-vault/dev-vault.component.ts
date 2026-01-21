import { Component, OnInit } from "@angular/core";

/**
 * Dev Vault Component - For testing the KeeperPass UI design without authentication
 * This component provides mock data and bypasses auth guards
 */
@Component({
  selector: "app-dev-vault",
  templateUrl: "./dev-vault.component.html",
  styleUrls: ["./dev-vault.component.scss"],
})
export class DevVaultComponent implements OnInit {
  mockCiphers = [
    {
      id: "1",
      name: "AA PROD dockerhub",
      type: "login",
      icon: "docker",
      context: "My Vault",
      username: "aa.production.agency@gmail.com",
      password: "••••••••••••••••",
    },
    {
      id: "2",
      name: "azure container registry",
      type: "login",
      icon: "azure",
      context: "YZY DIGITAL / yzy vault",
      username: "acryzyhubprdrc",
      password: "••••••••••••••••••••••••",
    },
    {
      id: "3",
      name: "bitwarden client",
      type: "note",
      icon: "note",
      context: "ALTIIM / Altiim notes",
      note: "running client web",
    },
    {
      id: "4",
      name: "clickup",
      type: "login",
      icon: "clickup",
      context: "My Vault",
      username: "ma.ezzeddine@yzydigital.com",
      password: "••••••••",
      badges: ["URL"],
    },
    {
      id: "5",
      name: "COMMON WORKFLOWS",
      type: "note",
      icon: "note",
      context: "YZY DIGITAL / yzy vault",
      note: "## COMMON WORKFLOW...",
      badges: ["shared"],
    },
    {
      id: "6",
      name: "devops",
      type: "note",
      icon: "note",
      context: "YZY DIGITAL / yzy vault",
      note: "kubectl delete deployment...",
    },
    {
      id: "7",
      name: "Directus",
      type: "note",
      icon: "note",
      context: "My Vault",
      note: "### 1!. Generate the Snaps...",
    },
    {
      id: "8",
      name: "DOCKER",
      type: "note",
      icon: "note",
      context: "ALTIIM / Altiim notes",
      note: "remove all containers",
      badges: ["shared"],
    },
  ];

  mockCollections = [
    { id: "1", name: "My Vault", count: 10 },
    { id: "2", name: "ALTIIM", count: 5 },
    { id: "3", name: "YZY DIGITAL", count: 8 },
  ];

  selectedCipherId: string | null = null;
  searchText = "";

  constructor() {}

  ngOnInit(): void {}

  selectCipher(id: string): void {
    this.selectedCipherId = id;
  }

  getSelectedCipher() {
    return this.mockCiphers.find((c) => c.id === this.selectedCipherId);
  }

  getFilteredCiphers() {
    return this.mockCiphers.filter((cipher) =>
      cipher.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
