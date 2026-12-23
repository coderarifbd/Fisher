export interface ClientEntry {
  id: string;
  name: string;
  /**
   * Individual client toggle. Set to false to hide a specific brand entry
   * independently without affecting the rest of the section.
   */
  enabled: boolean;
  /**
   * Path to an authentic, official brand asset (e.g., "/clients/rolex.png").
   */
  logoSrc: string | null;
  /**
   * Optical sizing class to ensure visual weight parity across stacked emblems
   * and wide horizontal wordmarks.
   */
  heightClass: string;
}

export const clientsConfig = {
  /**
   * Master toggle for the Selected Clients showcase.
   * Individual entries below can also be enabled or disabled independently.
   */
  showSelectedClients: true,
  eyebrow: "SELECTED CLIENTS",
  headline: "Experience Across Distinguished Brands.",
  clients: [
    {
      id: "rolex",
      name: "Rolex",
      enabled: true,
      logoSrc: "/clients/rolex.png",
      heightClass: "h-12 sm:h-14",
    },
    {
      id: "lvmh",
      name: "LVMH",
      enabled: true,
      logoSrc: "/clients/lvmh.svg",
      heightClass: "h-7 sm:h-8",
    },
    {
      id: "seiko",
      name: "Seiko",
      enabled: true,
      logoSrc: "/clients/seiko.svg",
      heightClass: "h-6 sm:h-7",
    },
    {
      id: "casio",
      name: "Casio",
      enabled: true,
      logoSrc: "/clients/casio.svg",
      heightClass: "h-6 sm:h-7",
    },
    {
      id: "omega",
      name: "Omega",
      enabled: true,
      logoSrc: "/clients/omega.svg",
      heightClass: "h-11 sm:h-12",
    },
  ] as ClientEntry[],
};
