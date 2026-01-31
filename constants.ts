
import { Stage, Priority, Task, ColumnType, Advisor, Client, InventoryItem, TapizRow, BlindsRow, CarpRow, TapiceriaRow, LambRow, StudioLineaRow } from './types';

export const COLUMNS: ColumnType[] = [
  { id: Stage.PROSPECTOS, title: 'Prospectos', color: 'border-zinc-400' },
  { id: Stage.COTIZADOS, title: 'Prospectos Cotizados', color: 'border-zinc-500' },
  { id: Stage.EN_LA_MIRA, title: 'En La mira', color: 'border-zinc-600' },
  { id: Stage.CERRADOS, title: 'Cerrados en proceso', color: 'border-zinc-800' },
  { id: Stage.ENTREGA_MES, title: 'Entrega este mes', color: 'border-zinc-900' },
  { id: Stage.ENTREGA_SEMANA, title: 'Entrega esta semana', color: 'border-black' },
];

export const ADVISORS: Advisor[] = [
  { name: 'Esmeralda', abbr: 'ESM' },
  { name: 'Cristina', abbr: 'CRI' },
  { name: 'Alexandra', abbr: 'ALE' },
  { name: 'Adlemi', abbr: 'ADL' },
  { name: 'Karla', abbr: 'KAR' },
  { name: 'Jimena', abbr: 'JIM' },
  { name: 'Larry', abbr: 'LAR' },
  { name: 'Nayeli', abbr: 'NAY' },
  { name: 'Esteban', abbr: 'EST' },
];

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'c1',
    firstName: 'Nicolas',
    lastName: 'Diaz',
    mobile: '686-123-4567',
    phone: '',
    addressHome: 'Residencial San Pedro, Mexicali',
    addressOffice: '',
    addressOther: '',
    projects: 'Venta Lambritech Sala'
  },
  {
    id: 'c2',
    firstName: 'Glenda',
    lastName: 'Siono',
    mobile: '686-234-5678',
    phone: '',
    addressHome: 'Villa Colonial, Mexicali',
    addressOffice: '',
    addressOther: '',
    projects: 'Cortinas y Blinds'
  },
  {
    id: 'c3',
    firstName: 'Acuario',
    lastName: 'Mercantil',
    mobile: '686-345-6789',
    phone: '686-555-1212',
    addressHome: 'Blvd. Benito Juarez 1200',
    addressOffice: 'Corporativo Mercantil',
    addressOther: '',
    projects: 'Proyecto Oficinas Studio Workplace'
  },
  {
    id: 'c4',
    firstName: 'Alberto',
    lastName: 'Chavez',
    mobile: '686-456-7890',
    phone: '',
    addressHome: 'Colonia Corregidora',
    addressOffice: '',
    addressOther: '',
    projects: 'Mobiliario de Carpintería'
  },
  {
    id: 'c5',
    firstName: 'Eva',
    lastName: 'Vidal',
    mobile: '686-567-8901',
    phone: '',
    addressHome: 'Puerta de Hierro',
    addressOffice: '',
    addressOther: '',
    projects: 'Tapicería Sofá Millie'
  },
  {
    id: 'c6',
    firstName: 'Gaby',
    lastName: 'Ferraez',
    mobile: '686-678-9012',
    phone: '',
    addressHome: 'Casa Magna',
    addressOffice: '',
    addressOther: '',
    projects: 'Papel Tapiz Recámara'
  }
];

export const INITIAL_TAPIZ_DATA: TapizRow[] = [
  { id: 't-init-1', folio: 'SL-INIT', asesor: 'CRI', cliente: 'Gaby Ferraez', fechaVenta: '2025-01-21', fechaEntrega: '2025-01-28', qty: 3, solicitarSpecs: true, eta: '2025-01-28', instProgram: '2025-02-08', matEntregado: false, recordatorio: false, cobranza: false },
];

export const INITIAL_BLINDS_DATA: BlindsRow[] = [
  { id: 'b-init-1', folio: 'SL-INIT', asesor: 'ALE', cliente: 'Glenda Siono', fechaVenta: '2025-01-04', prod: 'Cort.', levantamiento: true, ordenCerrada: true, eta: '2025-01-28', instProg: '2025-02-10', planchada: '2025-02-09', specs: false, rec: false, cobranza: false },
];

export const INITIAL_LINEA_DATA: StudioLineaRow[] = [
  { id: 'sl-1', folio: 'SL-INIT', asesor: 'ALE', cliente: 'Acuario Mercantil', proyecto: 'Recepción', levant: true, diseno: null, pptx: null, coti: null, presentacion: '', cobranza: null },
];

export const INITIAL_CARP_DATA: CarpRow[] = [
  { id: 'c-init-1', folio: 'SL-INIT', asesor: 'ALE', cliente: 'Alberto Chavez', specsModelo: false, bom1: false, levantam: true, inicioModelo: true, revKarla1: false, revLarry1: false, modeloFinal: false, revCompaneras: false, revKarla2: false, revLarry2: false, bom2: false, inicioPianos: false, revKL1: false, pianosFin: false, revKL2: false, anticipo: false, diasSpecs: false, diasAnti: false, diasPianos: false, etd: false, cloud: false, revKL3: false, envPago: false, pagado: false, recepcion: false, confirmar: false },
];

export const INITIAL_TAPICERIA_DATA: TapiceriaRow[] = [
  { id: 'tp-init-1', folio: 'SL-INIT', asesor: 'EST', cliente: 'Eva Vidal', levantamiento: true, telaFabrica: true, planoAprov: true, revisionKarla: true, especial: 'x', carpi: 'x', fechaAnticipo: '2025-01-10', fechaEntrega: '2025-02-10', etapa: 'Producción' },
];

export const INITIAL_LAMBRITECH_DATA: LambRow[] = [
  { id: 'l-init-1', folio: 'SL-INIT', asesor: 'ESM', cliente: 'Nicolas Diaz', fechaVenta: '2025-01-15', qty: '7 PANEL NOGAL', specsSolicitar: true, instProgr: '2025-01-25', specsInsta: true, recoleccion: true, recordator: false, cobranza: false },
];

const now = new Date().toISOString();

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'IN0001', name: 'PANEL LAMBRITECH INTERIOR WT039 NOGAL', description: '16X290', unitPrice: 189.00, stock: 224, reorderLevel: 150, backgroundTimeDays: 70, reorderQty: 154, restockDate: 'Nov 3-6', storeStock: 28, lastUpdated: now },
  { id: 'IN0002', name: 'PANEL LAMBRITECH INTERIOR WT038 ROBLE', description: '16X290', unitPrice: 189.00, stock: 301, reorderLevel: 150, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 24, lastUpdated: now },
  { id: 'IN0003', name: 'PANEL LAMBRITECH INTERIOR NOGAL + NEGRO', description: '16X290', unitPrice: 189.00, stock: 78, reorderLevel: 150, backgroundTimeDays: 70, reorderQty: 140, restockDate: 'Nov 3-6', storeStock: 4, lastUpdated: now },
  { id: 'IN0004', name: 'PANEL LAMBRITECH INTERIOR WT003 PAROTA', description: '16X290', unitPrice: 189.00, stock: 31, reorderLevel: 150, backgroundTimeDays: 70, reorderQty: 112, restockDate: 'Nov 3-6', storeStock: 2, lastUpdated: now },
  { id: 'IN0005', name: 'PANEL LAMBRITECH INTERIOR WT156 TAUPE', description: '16X290', unitPrice: 189.00, stock: 185, reorderLevel: 120, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 18, lastUpdated: now },
  { id: 'IN0006', name: 'PANEL LAMBRITECH INTERIOR WT041 NEGRO', description: '16X290', unitPrice: 189.00, stock: 165, reorderLevel: 150, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 34, lastUpdated: now },
  { id: 'IN0007', name: 'PANEL LAMBRITECH INTERIOR WT053 LATTE', description: '16X290', unitPrice: 189.00, stock: 128, reorderLevel: 150, backgroundTimeDays: 70, reorderQty: 126, restockDate: 'Nov 3-6', storeStock: 16, lastUpdated: now },
  { id: 'IN0008', name: 'PANEL LAMBRITECH INTERIOR WT155 GRIS', description: '16X290', unitPrice: 189.00, stock: 25, reorderLevel: 120, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 6, lastUpdated: now },
  { id: 'IN0009', name: 'PANEL LAMBRITECH INTERIOR WT122 DORADO', description: '16X290', unitPrice: 189.00, stock: 112, reorderLevel: 70, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 14, lastUpdated: now },
  { id: 'IN0010', name: 'PANEL LAMBRITECH INTERIOR NOGAL XL', description: '20*290', unitPrice: 349.00, stock: 76, reorderLevel: 50, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 60, lastUpdated: now },
  { id: 'IN0011', name: 'PANEL LAMBRITECH INTERIOR ROBLE XL', description: '20*290', unitPrice: 349.00, stock: 82, reorderLevel: 50, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 64, lastUpdated: now },
  { id: 'IN0012', name: 'ESQUINERO NOGAL INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 303, reorderLevel: 100, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0013', name: 'ESQUINERO ROBLE INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 82, reorderLevel: 50, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0014', name: 'ESQUINERO PAROTA INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 70, reorderLevel: 35, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0015', name: 'ESQUINERO TAUPE INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 42, reorderLevel: 23, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0016', name: 'ESQUINERO NEGRO INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 71, reorderLevel: 70, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0017', name: 'ESQUINERO LATTE INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 39, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0018', name: 'ESQUINERO GRIS INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 27, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0019', name: 'ESQUINERO DORADO INTERIOR', description: '2.5*2.5*300', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0020', name: 'ESQUINERO INTERNO NOGAL INTERIOR', description: '2.7*.12*300', unitPrice: 170.00, stock: 50, reorderLevel: 8, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 50, lastUpdated: now },
  { id: 'IN0021', name: 'ESQUINERO INTERNO NEGRO INTERIOR', description: '2.7*.12*300', unitPrice: 170.00, stock: 50, reorderLevel: 8, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 50, lastUpdated: now },
  { id: 'IN0022', name: 'ESQUINERO INTERNO PAROTA INTERIOR', description: '2.7*.12*300', unitPrice: 170.00, stock: 50, reorderLevel: 8, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 50, lastUpdated: now },
  { id: 'IN0023', name: 'ESQUINERO INTERNO ROBLE INTERIOR', description: '2.7*.12*300', unitPrice: 170.00, stock: 50, reorderLevel: 8, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 50, lastUpdated: now },
  { id: 'IN0024', name: 'HERRAJE DE ENSAMBLE LAMBRITECH', description: '.35*.47', unitPrice: 8.00, stock: 10000, reorderLevel: 8000, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 300, lastUpdated: now },
  { id: 'IN0025', name: 'PANEL LAMBRITECH EXTERIOR LIGHT WALNUT', description: '22*290', unitPrice: 699.00, stock: 202, reorderLevel: 120, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 80, lastUpdated: now },
  { id: 'IN0026', name: 'PANEL LAMBRITECH EXTERIOR IPE', description: '22*290', unitPrice: 699.00, stock: 61, reorderLevel: 100, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 20, lastUpdated: now },
  { id: 'IN0027', name: 'PANEL LAMBRITECH EXTERIOR TEKA', description: '22*290', unitPrice: 699.00, stock: -19, reorderLevel: 100, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0028', name: 'PANEL LAMBRITECH EXTERIOR NEGRO', description: '22*290', unitPrice: 699.00, stock: 100, reorderLevel: 50, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0029', name: 'ESQUINERO LIGHT WALNUTE EXTERIOR', description: '4.5*4.5*290', unitPrice: 385.00, stock: 34, reorderLevel: 25, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0030', name: 'ESQUINERO IPE EXTERIOR', description: '4.5*4.5*290', unitPrice: 385.00, stock: 25, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0031', name: 'ESQUINERO TEKA EXTERIOR', description: '4.5*4.5*290', unitPrice: 385.00, stock: 21, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0032', name: 'ESQUINERO NEGRO EXTERIOR', description: '4.5*4.5*290', unitPrice: 385.00, stock: 20, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0033', name: 'WALL CLADDING LIGHT WALNUT', description: '15.6*290', unitPrice: 499.00, stock: 115, reorderLevel: 80, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0034', name: 'WALL CLADDING IPE', description: '15.6*290', unitPrice: 499.00, stock: 120, reorderLevel: 80, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0035', name: 'WALL CLADDING TEKA', description: '15.6*290', unitPrice: 499.00, stock: 0, reorderLevel: 70, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0036', name: 'PIETRAVC BLANCO', description: '122*290*.3', unitPrice: 1395.00, stock: 27, reorderLevel: 30, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0037', name: 'PIETRAVC NEGRO', description: '122*290*.3', unitPrice: 1395.00, stock: 63, reorderLevel: 30, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0038', name: 'PIETRAVC GRIS', description: '122*290*.3', unitPrice: 1395.00, stock: 90, reorderLevel: 30, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0039', name: 'PANEL ESPEJO SILVER', description: '122*300*.8', unitPrice: 2650.00, stock: 45, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 30, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0040', name: 'PANEL ESPEJO NEGRO', description: '122*300*.8', unitPrice: 2650.00, stock: 27, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0041', name: 'PANEL ESPEJO DORADO', description: '122*300*.8', unitPrice: 2650.00, stock: 15, reorderLevel: 10, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0042', name: 'PANEL ESPEJO CAFE', description: '122*300*.8', unitPrice: 2650.00, stock: 30, reorderLevel: 10, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0043', name: 'PANEL LISO LAMBRITECH NOGAL', description: '600*2900*.9', unitPrice: 1350.00, stock: 100, reorderLevel: 30, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0044', name: 'PANEL LISO LAMBRITECH ROBLE', description: '600*2900*.9', unitPrice: 1350.00, stock: 100, reorderLevel: 30, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0045', name: 'LAMBRICUSTIC NOGAL', description: '600*3000*.9', unitPrice: 1950.00, stock: 100, reorderLevel: 30, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0046', name: 'LAMBRICUSTIC TEKA', description: '600*3000*.9', unitPrice: 1950.00, stock: 80, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0047', name: 'PERFIL ALUMINIO PARA PANEL LISO NEGRO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0048', name: 'PERFIL ALUMINIO PARA PANEL LISO SILVER', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0049', name: 'PERFIL ALUMINIO PARA PANEL LISO DORADO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0050', name: 'PERFIL ALUMINIO PARA PANEL LISO CAFÉ', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0051', name: 'PERFIL ALUMINIO EN T PARA 8MM NEGRO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0052', name: 'PERFIL ALUMINIO EN T PARA 8MM SILVER', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0053', name: 'PERFIL ALUMINIO EN T PARA 8MM DORADO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0054', name: 'PERFIL ALUMINIO EN T PARA 8MM CAFÉ', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 20, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0055', name: 'PERFIL ALUMINIO ESQUINERO 8MM NEGRO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0056', name: 'PERFIL ALUMINIO ESQUINERO 8MM SILVER', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0057', name: 'PERFIL ALUMINIO ESQUINERO 8MM DORADO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0058', name: 'PERFIL ALUMINIO ESQUINERO 8MM CAFÉ', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0059', name: 'PERFIL ALUMINIO REMATE 8MM NEGRO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0060', name: 'PERFIL ALUMINIO REMATE 8MM SILVER', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0061', name: 'PERFIL ALUMINIO REMATE 8MM DORADO', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0062', name: 'PERFIL ALUMINIO REMATE 8MM CAFÉ', description: '295', unitPrice: 170.00, stock: 50, reorderLevel: 15, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0063', name: 'PISO SPC LATTE PLANK 7MM CAJA 1.403', description: '1525*230', unitPrice: 771.65, stock: 321, reorderLevel: 0, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0064', name: 'PISO SPC LATTE HERRINGBONE 7MM CAJA .825', description: '600*125', unitPrice: 0.00, stock: 448, reorderLevel: 0, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0065', name: 'PISO SPC NOGAL PLANK 7MM CAJA 1.403', description: '1525*230', unitPrice: 771.00, stock: 286, reorderLevel: 0, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0066', name: 'PISO SPC NOGAL CLARO 7MM CAJA 1.403', description: '1525*230', unitPrice: 771.00, stock: 0, reorderLevel: 0, backgroundTimeDays: 70, reorderQty: 0, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0067', name: 'PISO SPC NOGAL CLARO HERRINGBONE 7MM CAJA 1.403', description: '600*125', unitPrice: 0.00, stock: 0, reorderLevel: 0, backgroundTimeDays: 70, reorderQty: 0, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0068', name: 'PISO SPC GRIS CLARO 7MM CAJA 1.403', description: '1525*230', unitPrice: 771.00, stock: 0, reorderLevel: 0, backgroundTimeDays: 70, reorderQty: 0, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0069', name: 'PISO SCP GRIS OSCURO 7MM CAJA 1.403', description: '1525*230', unitPrice: 771.00, stock: 0, reorderLevel: 0, backgroundTimeDays: 70, reorderQty: 0, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0070', name: 'PLAFON PANEL PVC NOGAL CLARO', description: '25*595*.8', unitPrice: 399.00, stock: 500, reorderLevel: 100, backgroundTimeDays: 70, reorderQty: 0, restockDate: '', storeStock: 0, lastUpdated: now },
  { id: 'IN0071', name: 'VIGA DE PVC COLOR NOGAL WT039 INTERIOR', description: '5*10*290', unitPrice: 489.00, stock: 0, reorderLevel: 30, backgroundTimeDays: 70, reorderQty: 100, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
  { id: 'IN0072', name: 'HERRAJE DE FIJACIÓN VIGA INTERIOR 5*10', description: '5*10', unitPrice: 96.00, stock: 0, reorderLevel: 50, backgroundTimeDays: 70, reorderQty: 110, restockDate: 'Nov 3-6', storeStock: 0, lastUpdated: now },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Proyecto Oficinas Mercantil',
    company: 'Acuario Mercantil',
    product: 'Workplace Design',
    advisor: 'ESM',
    amount: 85000,
    stage: Stage.PROSPECTOS,
    priority: Priority.HIGH,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];
