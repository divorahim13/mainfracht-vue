import type { CargoPriority, DockState, Lang, ShipmentStatus } from "../domain/types";

export interface TranslationPack {
  brandTagline: string;
  hubLocation: string;
  sidebar: {
    dashboard: string;
    terminal: string;
    disposition: string;
    shipments: string;
    apiMonitor: string;
    settings: string;
    systemOnline: string;
    regionLabel: string;
  };
  nav: {
    workbench: string;
    apiInspector: string;
    apiOkPill: string;
    resetDemo: string;
    portfolio: string;
    impressum: string;
    datenschutz: string;
  };
  ergonomy: {
    label: string;
    dispatcher: string;
    terminal: string;
    dispatcherHint: string;
    terminalHint: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    newShipmentBtn: string;
    openApiBtn: string;
    journeyTitle: string;
    steps: Array<{ title: string; desc: string }>;
  };
  kpis: {
    delayed: string;
    delayedSub: string;
    inYard: string;
    inYardSub: string;
    atDock: string;
    atDockSub: string;
    utilization: string;
    utilizationSub: string;
  };
  dockBoard: {
    title: string;
    subtitle: string;
    liveStatusPill: string;
    allZones: string;
    zoneLabel: string;
    maxTons: string;
    free: string;
    assigned: string;
    maintenance: string;
    releaseBtn: string;
    emptySlot: string;
    assignHint: string;
    clickAssign: string;
    clickEdit: string;
    clickMaint: string;
    modalAssignTitle: string;
    modalMaintTitle: string;
    noWaitingTrucks: string;
    enableMaintBtn: string;
    disableMaintBtn: string;
    overweight: string;
  };
  table: {
    title: string;
    searchPlaceholder: string;
    exceptionFirst: string;
    allStatuses: string;
    allPriorities: string;
    clearFilter: string;
    activeFilterLabel: string;
    columns: {
      reference: string;
      carrierPlate: string;
      routeEta: string;
      load: string;
      status: string;
      dock: string;
      actions: string;
    };
    autoAssign: string;
    inspect: string;
    noMatch: string;
    delayMin: string;
    palletsShort: string;
  };
  drawer: {
    title: string;
    carrierDetails: string;
    routeTiming: string;
    dockAllocation: string;
    selectDock: string;
    unassigned: string;
    applyChanges: string;
    markCompleted: string;
    deleteRecord: string;
    notesLabel: string;
    delayLabel: string;
    statusLabel: string;
    close: string;
    conflictPrefix: string;
  };
  createModal: {
    title: string;
    subtitle: string;
    reference: string;
    carrier: string;
    licensePlate: string;
    origin: string;
    destination: string;
    etaTime: string;
    slotWindow: string;
    weightTons: string;
    pallets: string;
    priority: string;
    notes: string;
    submit: string;
    cancel: string;
  };
  apiDrawer: {
    title: string;
    subtitle: string;
    healthCard: string;
    runHealthCheck: string;
    openSpecBtn: string;
    auditLogTitle: string;
    qaMatrixTitle: string;
    noCallsYet: string;
    triggerSampleGet: string;
  };
  statuses: Record<ShipmentStatus, string>;
  priorities: Record<CargoPriority, string>;
  dockStates: Record<DockState, string>;
  reasons: Record<string, string>;
  footer: {
    rights: string;
    support: string;
    builtFor: string;
  };
  legal: {
    backToApp: string;
    impressumTitle: string;
    impressumLead: string;
    datenschutzTitle: string;
    datenschutzLead: string;
  };
}

export const DICTIONARIES: Record<Lang, TranslationPack> = {
  de: {
    brandTagline: "Yard & Rampen-Leitstand",
    hubLocation: "Hub Frankfurt, FRA-01",
    sidebar: {
      dashboard: "Dashboard",
      terminal: "Rampen-Terminal",
      disposition: "Disposition",
      shipments: "Sendungen",
      apiMonitor: "API Monitor",
      settings: "Einstellungen",
      systemOnline: "System Online",
      regionLabel: "Frankfurt Rhein-Main",
    },
    nav: {
      workbench: "Leitstand",
      apiInspector: "REST-API: OK",
      apiOkPill: "REST-API: OK",
      resetDemo: "Reset",
      portfolio: "devdivo.my.id",
      impressum: "Impressum",
      datenschutz: "Datenschutz",
    },
    ergonomy: {
      label: "Ergonomie-Modus",
      dispatcher: "Disponent Classic",
      terminal: "Rampen-Terminal Touch",
      dispatcherHint: "Kompakte Multi-Spalten-Ansicht für Leitstand-Monitore",
      terminalHint: "Vergrößerte Touch-Flächen (48px+) & Hochkontrast für Hallen-Tablets",
    },
    hero: {
      badge: "Vue 3 + TypeScript GUI-PoC • Live REST-API",
      title: "Echtzeit-Disposition für LKW-Zulauf & Torbelegung",
      subtitle:
        "Exception-First Yard Management für den Knotenpunkt Rhein-Main: Störungen sofort erkennen, freie Laderampen per 1-Klick zuweisen und Schnittstellen live prüfen.",
      newShipmentBtn: "Ankunft erfassen",
      openApiBtn: "API & Tests prüfen",
      journeyTitle: "User-Journey Workflow (GUI-PoC)",
      steps: [
        { title: "1. Abweichungen erkennen", desc: "Verspätete Touren erscheinen automatisch oben" },
        { title: "2. Freies Tor prüfen", desc: "Tonnage & Status an Tor R1–R8 abgleichen" },
        { title: "3. 1-Klick Zuweisung", desc: "LKW direkt via PATCH /api/shipments andocken" },
        { title: "4. Ergonomie testen", desc: "Zwischen Disponent & Terminal-Modus wechseln" },
      ],
    },
    kpis: {
      delayed: "Verspätungen",
      delayedSub: "Sofortige Eskalation",
      inYard: "Im Hof (Wartezone)",
      inYardSub: "Bereit zur Zuweisung",
      atDock: "An Rampe aktiv",
      atDockSub: "Verladung läuft",
      utilization: "Tor-Auslastung",
      utilizationSub: "Aktive Rampen R1–R8",
    },
    dockBoard: {
      title: "Rampen-Belegungsboard (Tor R1–R8)",
      subtitle: "Live-Status je Verladetor inkl. maximaler Traglast",
      liveStatusPill: "Live-Status · Auto-Tor verfügbar",
      allZones: "Alle Tore",
      zoneLabel: "Sektor",
      maxTons: "max.",
      free: "Frei",
      assigned: "Belegt",
      maintenance: "Wartung",
      releaseBtn: "Tor räumen",
      emptySlot: "Freie Rampe — bereit für Abruf",
      assignHint: "Wählen Sie eine Sendung mit 'Auto-Tor' oder im Detail-Drawer",
      clickAssign: "Klicken → LKW zuweisen",
      clickEdit: "Klicken → Details & Bearbeiten",
      clickMaint: "Klicken → Tor freigeben",
      modalAssignTitle: "LKW direkt an Tor zuweisen",
      modalMaintTitle: "Wartungsstatus steuern",
      noWaitingTrucks: "Derzeit warten keine offenen Touren im Hof.",
      enableMaintBtn: "Tor in Wartung setzen",
      disableMaintBtn: "Wartung beenden & Tor freigeben",
      overweight: "Zu schwer",
    },
    table: {
      title: "Sendungs- & Fahrzeugliste",
      searchPlaceholder: "Suche nach Ref, Spedition, Kennzeichen oder Route...",
      exceptionFirst: "Störungen zuerst",
      allStatuses: "Alle Status",
      allPriorities: "Alle Prioritäten",
      clearFilter: "Filter zurücksetzen",
      activeFilterLabel: "Aktiver Filter:",
      columns: {
        reference: "Referenz & Tour",
        carrierPlate: "Spedition / KFZ",
        routeEta: "Relation & ETA",
        load: "Ladung",
        status: "Status",
        dock: "Rampe",
        actions: "Aktion",
      },
      autoAssign: "Auto-Tor",
      inspect: "Details",
      noMatch: "Keine passenden Sendungen gefunden.",
      delayMin: "Min.",
      palletsShort: "Pal.",
    },
    drawer: {
      title: "Sendungs- & Rampensteuerung",
      carrierDetails: "Fahrzeug & Spediteur",
      routeTiming: "Relation & Zeitfenster",
      dockAllocation: "Rampen-Zuweisung (REST PATCH)",
      selectDock: "Ziel-Rampe wählen",
      unassigned: "Keine Rampe (Wartezone)",
      applyChanges: "Änderung speichern",
      markCompleted: "Als abgefertigt abschließen",
      deleteRecord: "Sendung stornieren",
      notesLabel: "Dispo-Notiz",
      delayLabel: "Verspätung (Minuten)",
      statusLabel: "Aktueller Status",
      close: "Schließen",
      conflictPrefix: "Rampen-Konflikt:",
    },
    createModal: {
      title: "Neue LKW-Ankunft anmelden",
      subtitle: "Validiert mit Zod & direkt über POST /api/shipments gespeichert",
      reference: "Sendungs-Referenz",
      carrier: "Spedition",
      licensePlate: "Kennzeichen",
      origin: "Herkunft",
      destination: "Zielhub",
      etaTime: "ETA (HH:MM)",
      slotWindow: "Zeitfenster",
      weightTons: "Gewicht (t)",
      pallets: "Paletten",
      priority: "Priorität",
      notes: "Hinweise für Pförtner / Rampe",
      submit: "Ankunft anlegen",
      cancel: "Abbrechen",
    },
    apiDrawer: {
      title: "REST-API & Testautomatisierung",
      subtitle: "Live-Protokoll aller HTTP-Aufrufe sowie Endpunkt- & QA-Status",
      healthCard: "System-Health (/api/health)",
      runHealthCheck: "Healthcheck ausführen",
      openSpecBtn: "OpenAPI 3.1 Spec laden",
      auditLogTitle: "Live HTTP-Audit-Stream",
      qaMatrixTitle: "Automatisierte Qualitäts-Checks",
      noCallsYet: "Noch keine Live-API-Abrufe in dieser Sitzung.",
      triggerSampleGet: "GET /api/shipments testen",
    },
    statuses: {
      geplant: "Geplant",
      im_hof: "Im Hof",
      an_rampe: "An Rampe",
      verspaetet: "Verspätet",
      abgefertigt: "Abgefertigt",
    },
    priorities: {
      normal: "Standard",
      express: "Express",
      kuehlkette: "Kühlkette",
    },
    dockStates: {
      frei: "Frei",
      belegt: "Belegt",
      wartung: "Wartung",
    },
    reasons: {
      dock_not_found: "Gewähltes Tor existiert nicht.",
      dock_maintenance: "Tor befindet sich aktuell in der Wartung.",
      dock_occupied: "Tor ist bereits durch einen anderen LKW belegt.",
      weight_exceeded: "Gesamtgewicht überschreitet die Traglast des Tors.",
    },
    footer: {
      rights: "© 2026 devdivo.my.id • Alle Rechte vorbehalten",
      support: "Support: divo732@gmail.com",
      builtFor: "Vue 3 + TypeScript + REST-API GUI-PoC",
    },
    legal: {
      backToApp: "Zurück zum Leitstand",
      impressumTitle: "Impressum",
      impressumLead: "Angaben gemäß § 5 DDG (Demo- & Portfolio-Projekt von Divo Khairul Rahim Tarjono)",
      datenschutzTitle: "Datenschutzerklärung (DSGVO)",
      datenschutzLead: "Informationen zur Datenverarbeitung in dieser Demo-Anwendung",
    },
  },
  en: {
    brandTagline: "Yard & Dock Control Tower",
    hubLocation: "Hub Frankfurt, FRA-01",
    sidebar: {
      dashboard: "Dashboard",
      terminal: "Dock Terminal",
      disposition: "Dispatch Bays",
      shipments: "Shipments",
      apiMonitor: "API Monitor",
      settings: "Settings",
      systemOnline: "System Online",
      regionLabel: "Frankfurt Rhine-Main",
    },
    nav: {
      workbench: "Control Tower",
      apiInspector: "REST-API: OK",
      apiOkPill: "REST-API: OK",
      resetDemo: "Reset",
      portfolio: "devdivo.my.id",
      impressum: "Legal Notice",
      datenschutz: "Privacy",
    },
    ergonomy: {
      label: "Ergonomics Mode",
      dispatcher: "Dispatcher Classic",
      terminal: "Dock Terminal Touch",
      dispatcherHint: "High-density multi-column view for control room monitors",
      terminalHint: "Enlarged 48px+ touch targets & high-contrast layout for yard tablets",
    },
    hero: {
      badge: "Vue 3 + TypeScript GUI-PoC • Live REST API",
      title: "Real-Time Truck Arrival & Dock Bay Dispatch",
      subtitle:
        "Exception-first yard management for the Rhine-Main corridor: surface delays immediately, assign free docks in one click, and inspect live REST calls.",
      newShipmentBtn: "Register Arrival",
      openApiBtn: "Inspect API & QA",
      journeyTitle: "User-Journey Workflow (GUI-PoC)",
      steps: [
        { title: "1. Spot Exceptions", desc: "Delayed tours float automatically to the top" },
        { title: "2. Verify Free Bay", desc: "Match tonnage & zone limits across Bays R1–R8" },
        { title: "3. 1-Click Dispatch", desc: "Dock trucks directly via PATCH /api/shipments" },
        { title: "4. Switch Ergonomics", desc: "Compare Desktop vs High-Contrast Terminal UI" },
      ],
    },
    kpis: {
      delayed: "Delayed Tours",
      delayedSub: "Requires immediate triage",
      inYard: "In Holding Yard",
      inYardSub: "Ready for dock call",
      atDock: "Active at Dock",
      atDockSub: "Loading / unloading",
      utilization: "Dock Utilization",
      utilizationSub: "Active bays R1–R8",
    },
    dockBoard: {
      title: "Dock Bay Board (Bay R1–R8)",
      subtitle: "Live dock occupancy & weight limits across all gates",
      liveStatusPill: "Live Status · Auto-Bay ready",
      allZones: "All Bays",
      zoneLabel: "Zone",
      maxTons: "max",
      free: "Free",
      assigned: "Occupied",
      maintenance: "Maint.",
      releaseBtn: "Release Bay",
      emptySlot: "Available bay — ready for dispatch",
      assignHint: "Use 'Auto-Bay' on a shipment row or open the detail drawer",
      clickAssign: "Click → Assign truck",
      clickEdit: "Click → Edit dispatch",
      clickMaint: "Click → End maintenance",
      modalAssignTitle: "Assign Waiting Truck to Bay",
      modalMaintTitle: "Bay Maintenance Control",
      noWaitingTrucks: "No unassigned trucks currently waiting in yard.",
      enableMaintBtn: "Set Bay to Maintenance",
      disableMaintBtn: "End Maintenance & Open Bay",
      overweight: "Over limit",
    },
    table: {
      title: "Inbound Shipments & Fleet Queue",
      searchPlaceholder: "Search ref, carrier, plate, or route...",
      exceptionFirst: "Exceptions first",
      allStatuses: "All statuses",
      allPriorities: "All priorities",
      clearFilter: "Reset filter",
      activeFilterLabel: "Active filter:",
      columns: {
        reference: "Reference & Tour",
        carrierPlate: "Carrier / Plate",
        routeEta: "Route & ETA",
        load: "Cargo Load",
        status: "Status",
        dock: "Dock Bay",
        actions: "Action",
      },
      autoAssign: "Auto-Bay",
      inspect: "Details",
      noMatch: "No matching shipments found.",
      delayMin: "min",
      palletsShort: "pal.",
    },
    drawer: {
      title: "Shipment & Dock Control",
      carrierDetails: "Carrier & Vehicle",
      routeTiming: "Route & Slot Window",
      dockAllocation: "Dock Assignment (REST PATCH)",
      selectDock: "Select target bay",
      unassigned: "Unassigned (Holding Yard)",
      applyChanges: "Save Changes",
      markCompleted: "Complete & Clear Bay",
      deleteRecord: "Cancel Shipment",
      notesLabel: "Dispatch Notes",
      delayLabel: "Delay (Minutes)",
      statusLabel: "Operational Status",
      close: "Close",
      conflictPrefix: "Dock Conflict:",
    },
    createModal: {
      title: "Register New Truck Arrival",
      subtitle: "Validated with Zod and persisted via POST /api/shipments",
      reference: "Shipment Reference",
      carrier: "Carrier",
      licensePlate: "License Plate",
      origin: "Origin",
      destination: "Destination Hub",
      etaTime: "ETA (HH:MM)",
      slotWindow: "Time Slot",
      weightTons: "Weight (t)",
      pallets: "Pallets",
      priority: "Priority",
      notes: "Gate / Dock Instructions",
      submit: "Create Arrival",
      cancel: "Cancel",
    },
    apiDrawer: {
      title: "REST API & Test Automation",
      subtitle: "Live HTTP audit stream, OpenAPI 3.1 contract, and QA suite telemetry",
      healthCard: "System Health (/api/health)",
      runHealthCheck: "Run Healthcheck",
      openSpecBtn: "Fetch OpenAPI 3.1 Spec",
      auditLogTitle: "Live HTTP Audit Log",
      qaMatrixTitle: "Automated Quality Matrix",
      noCallsYet: "No live API calls recorded yet in this session.",
      triggerSampleGet: "Test GET /api/shipments",
    },
    statuses: {
      geplant: "Scheduled",
      im_hof: "In Yard",
      an_rampe: "At Dock",
      verspaetet: "Delayed",
      abgefertigt: "Completed",
    },
    priorities: {
      normal: "Standard",
      express: "Express",
      kuehlkette: "Cold Chain",
    },
    dockStates: {
      frei: "Free",
      belegt: "Occupied",
      wartung: "Maintenance",
    },
    reasons: {
      dock_not_found: "Selected dock bay does not exist.",
      dock_maintenance: "Selected bay is under maintenance.",
      dock_occupied: "Selected bay is already occupied by another truck.",
      weight_exceeded: "Cargo weight exceeds maximum bay capacity.",
    },
    footer: {
      rights: "© 2026 devdivo.my.id • All rights reserved",
      support: "Support: divo732@gmail.com",
      builtFor: "Vue 3 + TypeScript + REST API GUI-PoC",
    },
    legal: {
      backToApp: "Back to Control Tower",
      impressumTitle: "Legal Notice (Impressum)",
      impressumLead: "Portfolio & Technical GUI-PoC built by Divo Khairul Rahim Tarjono",
      datenschutzTitle: "Privacy Policy (GDPR)",
      datenschutzLead: "Data handling details for this logistics demonstration platform",
    },
  },
  id: {
    brandTagline: "Pusat Kontrol Yard & Dermaga",
    hubLocation: "Hub Frankfurt, FRA-01",
    sidebar: {
      dashboard: "Dashboard",
      terminal: "Terminal Dermaga",
      disposition: "Disposisi Pintu",
      shipments: "Pengiriman",
      apiMonitor: "API Monitor",
      settings: "Pengaturan",
      systemOnline: "Sistem Online",
      regionLabel: "Frankfurt Rhein-Main",
    },
    nav: {
      workbench: "Leitstand",
      apiInspector: "REST-API: OK",
      apiOkPill: "REST-API: OK",
      resetDemo: "Reset",
      portfolio: "devdivo.my.id",
      impressum: "Impressum",
      datenschutz: "Privasi",
    },
    ergonomy: {
      label: "Mode Ergonomi",
      dispatcher: "Disponent Klasik",
      terminal: "Terminal Sentuh Dermaga",
      dispatcherHint: "Tampilan multi-kolom padat informasi untuk monitor ruang kontrol",
      terminalHint: "Tombol sentuh besar (48px+) & kontras tinggi untuk tablet lapangan",
    },
    hero: {
      badge: "Vue 3 + TypeScript GUI-PoC • Live REST-API",
      title: "Disposisi Truk & Alokasi Pintu Muat Real-Time",
      subtitle:
        "Manajemen yard berbasis prioritas masalah untuk koridor Rhein-Main: deteksi keterlambatan seketika, tugaskan pintu muat 1-klik, dan pantau REST API langsung.",
      newShipmentBtn: "Catat Kedatangan",
      openApiBtn: "Cek API & QA",
      journeyTitle: "Alur User-Journey (GUI-PoC)",
      steps: [
        { title: "1. Deteksi Keterlambatan", desc: "Truk terlambat otomatis naik ke baris paling atas" },
        { title: "2. Cek Pintu Kosong", desc: "Sesuaikan kapasitas tonase di Pintu R1–R8" },
        { title: "3. Tugaskan 1-Klik", desc: "Sandarkan truk via PATCH /api/shipments" },
        { title: "4. Uji Mode Ergonomi", desc: "Beralih antara mode Desktop & Tablet Terminal" },
      ],
    },
    kpis: {
      delayed: "Truk Terlambat",
      delayedSub: "Butuh penanganan segera",
      inYard: "Menunggu di Yard",
      inYardSub: "Siap dipanggil ke pintu",
      atDock: "Aktif di Dermaga",
      atDockSub: "Proses bongkar muat",
      utilization: "Okupansi Pintu",
      utilizationSub: "Pintu aktif R1–R8",
    },
    dockBoard: {
      title: "Papan Status Pintu Dermaga (Tor R1–R8)",
      subtitle: "Status live setiap pintu muat beserta batas kapasitas tonase",
      liveStatusPill: "Status Live · Auto-Pintu siap",
      allZones: "Semua Pintu",
      zoneLabel: "Zona",
      maxTons: "maks",
      free: "Kosong",
      assigned: "Terisi",
      maintenance: "Perawatan",
      releaseBtn: "Kosongkan",
      emptySlot: "Pintu kosong — siap menerima truk",
      assignHint: "Klik 'Auto-Pintu' pada tabel atau atur dari panel detail",
      clickAssign: "Klik → Tugaskan truk",
      clickEdit: "Klik → Detail & Edit",
      clickMaint: "Klik → Aktifkan pintu",
      modalAssignTitle: "Tugaskan Truk ke Pintu Ini",
      modalMaintTitle: "Kontrol Perawatan Pintu",
      noWaitingTrucks: "Tidak ada truk menunggu yang belum mendapat pintu.",
      enableMaintBtn: "Tandai Pintu Dalam Perawatan",
      disableMaintBtn: "Selesaikan Perawatan & Buka Pintu",
      overweight: "Melebihi batas",
    },
    table: {
      title: "Antrean Pengiriman & Armada",
      searchPlaceholder: "Cari kode, ekspedisi, pelat nomor, atau rute...",
      exceptionFirst: "Prioritas terlambat",
      allStatuses: "Semua status",
      allPriorities: "Semua prioritas",
      clearFilter: "Reset filter",
      activeFilterLabel: "Filter aktif:",
      columns: {
        reference: "Referensi & Tur",
        carrierPlate: "Ekspedisi / Pelat",
        routeEta: "Rute & ETA",
        load: "Muatan",
        status: "Status",
        dock: "Pintu",
        actions: "Aksi",
      },
      autoAssign: "Auto-Pintu",
      inspect: "Detail",
      noMatch: "Tidak ada pengiriman yang cocok.",
      delayMin: "mnt",
      palletsShort: "pal.",
    },
    drawer: {
      title: "Kontrol Pengiriman & Pintu Muat",
      carrierDetails: "Armada & Ekspedisi",
      routeTiming: "Rute & Jadwal Slot",
      dockAllocation: "Penugasan Pintu (REST PATCH)",
      selectDock: "Pilih pintu tujuan",
      unassigned: "Belum ditugaskan (Area Tunggu)",
      applyChanges: "Simpan Perubahan",
      markCompleted: "Selesaikan & Bebaskan Pintu",
      deleteRecord: "Batalkan Pengiriman",
      notesLabel: "Catatan Disposisi",
      delayLabel: "Keterlambatan (Menit)",
      statusLabel: "Status Operasional",
      close: "Tutup",
      conflictPrefix: "Konflik Pintu:",
    },
    createModal: {
      title: "Daftarkan Kedatangan Truk Baru",
      subtitle: "Divalidasi dengan Zod & disimpan langsung via POST /api/shipments",
      reference: "Referensi Pengiriman",
      carrier: "Ekspedisi",
      licensePlate: "Pelat Nomor",
      origin: "Kota Asal",
      destination: "Hub Tujuan",
      etaTime: "ETA (HH:MM)",
      slotWindow: "Slot Waktu",
      weightTons: "Berat (t)",
      pallets: "Jumlah Palet",
      priority: "Prioritas",
      notes: "Instruksi Gerbang / Dermaga",
      submit: "Simpan Kedatangan",
      cancel: "Batal",
    },
    apiDrawer: {
      title: "Inspektor REST-API & QA Otomatis",
      subtitle: "Log panggilan HTTP langsung, kontrak OpenAPI 3.1, & ringkasan pengujian",
      healthCard: "Kesehatan Sistem (/api/health)",
      runHealthCheck: "Jalankan Healthcheck",
      openSpecBtn: "Muat OpenAPI 3.1 Spec",
      auditLogTitle: "Log Audit HTTP Live",
      qaMatrixTitle: "Matriks Pengujian Otomatis",
      noCallsYet: "Belum ada panggilan API di sesi ini.",
      triggerSampleGet: "Uji GET /api/shipments",
    },
    statuses: {
      geplant: "Terjadwal",
      im_hof: "Di Yard",
      an_rampe: "Di Pintu",
      verspaetet: "Terlambat",
      abgefertigt: "Selesai",
    },
    priorities: {
      normal: "Standar",
      express: "Ekspres",
      kuehlkette: "Rantai Dingin",
    },
    dockStates: {
      frei: "Kosong",
      belegt: "Terisi",
      wartung: "Perawatan",
    },
    reasons: {
      dock_not_found: "Pintu dermaga yang dipilih tidak ditemukan.",
      dock_maintenance: "Pintu dermaga sedang dalam perawatan.",
      dock_occupied: "Pintu dermaga sudah terisi oleh truk lain.",
      weight_exceeded: "Berat muatan melebihi kapasitas maksimal pintu.",
    },
    footer: {
      rights: "© 2026 devdivo.my.id • Hak cipta dilindungi",
      support: "Dukungan: divo732@gmail.com",
      builtFor: "Vue 3 + TypeScript + REST-API GUI-PoC",
    },
    legal: {
      backToApp: "Kembali ke Leitstand",
      impressumTitle: "Impressum (Informasi Legal)",
      impressumLead: "Proyek Portofolio & GUI-PoC Logistik oleh Divo Khairul Rahim Tarjono",
      datenschutzTitle: "Kebijakan Privasi (DSGVO)",
      datenschutzLead: "Informasi pemrosesan data pada aplikasi demonstrasi logistik ini",
    },
  },
};
