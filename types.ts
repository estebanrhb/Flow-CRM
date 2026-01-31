export enum Stage {
  PROSPECTOS = 'Prospectos',
  COTIZADOS = 'Prospectos Cotizados',
  EN_LA_MIRA = 'En La mira',
  CERRADOS = 'Cerrados en proceso',
  ENTREGA_MES = 'Entrega este mes',
  ENTREGA_SEMANA = 'Entrega esta semana'
}

export enum Priority {
  LOW = 'Baja',
  MEDIUM = 'Media',
  HIGH = 'Alta',
  URGENT = 'Urgente'
}

export interface QuotationFile {
  name: string;
  data: string;
  type: string;
}

export type SaleType = 
  | 'Venta sin seguimiento' 
  | 'Venta Individual' 
  | 'Venta Microproyecto' 
  | 'Venta Proyecto' 
  | 'Venta MacroProyecto';

export type BusinessUnit = 
  | 'Studio Tapiz' 
  | 'Studio Blinds' 
  | 'Studio Taller Carpintería' 
  | 'Studio Taller Tapicería' 
  | 'Lambritech' 
  | 'Studio Workplace' 
  | 'Studio Living' 
  | 'Studio Línea diseño' 
  | 'Studio Línea ejecución' 
  | 'Servicios Externos'
  | 'Obra'
  | 'Apoyo Contable'
  | 'Apoyo Dirección';

export interface OrderItemTapiz {
  id: string;
  catalog: string;
  reference: string;
  qty: number;
}

export interface OrderItemBlinds {
  id: string;
  type: 'Persiana' | 'Cortina';
  provider: string;
  model: string;
  fabric: string;
  width: number;
  height: number;
  control?: string;
  facia?: string;
  costura?: string;
  fabric2?: string;
  opening?: string;
  confection1?: string;
  confection2?: string;
}

export interface OrderItemLambritech {
  id: string;
  product: string;
  qty: number;
  sku?: string;
  unitPrice?: number;
  subtotal?: number;
}

export interface OrderItemStudioLinea {
  id: string;
  proyecto: string;
}

export interface OrderItemCarpinteria {
  id: string;
  category: 'Melamina' | 'Fina' | 'Formica' | '';
  furnitureType: string[]; 
  materialInterior: string;
  materialFrentes: string;
  materialSegundo: string;
  colorCarpinteriaFina: string;
  materialZoclo: string;
  fondos: boolean;
  materialFondos: '1/4' | '3/4' | '';
  cargadores: boolean;
  entrepanios: 'Mensulas' | 'Fijas' | '';
  cubiertaTipo: 'Formica' | 'Piedra' | '';
  cubiertaNombre: string;
  cubiertaSuministra: 'Cliente' | 'Studio Linea' | '';
  herrajeBisagraTipo: string;
  herrajeBisagraCat: 'Generico' | 'Especial' | '';
  herrajeBisagraMod: string;
  herrajeRielTipo: string;
  herrajeRielCat: 'Generico' | 'Especial' | '';
  herrajeRielMod: string;
  herrajeRielOculto: boolean;
  jaladeras: boolean;
  jaladeraTipo: string[]; 
  pushToOpen: boolean;
  pushToOpenGabinete: string;
  herrajesEspeciales: string[]; 
  herrajesEspecialesOtro: string;
  tubos: boolean;
  tuboColor: 'Negro' | 'Cromado' | '';
  tuboForma: 'Ovalado' | 'Redondo' | '';
  gola: boolean;
  golaTipo: 'L' | 'C' | '';
  golaCTipo: 'A' | 'B' | '';
  luzLed: boolean;
  luzColor: string;
  luzDonde: string;
  repisasDecorativas: boolean;
  repisasMaterial: string;
  puertasVidrio: boolean;
  electrodomesticos: string[];
  observaciones: string;
  tiempoEntregaSemanas?: string;
}

export interface OrderItemTapiceria {
  id: string;
  furnitureType: string[];
  model: string;
  qty: string;
  fabric: string;
  provider: string;
  backCushions: boolean;
  decoCushions: boolean;
  decoCushionsFabric: string;
  foamType: 'Suave' | 'Media Firme' | 'Muy firme' | '';
  baseType: string;
  baseColor: string;
  generalMeasure: string;
  seatHeight: string;
  seatsType: 'Sueltos' | 'Unidos' | 'Pambazo' | 'N/A' | '';
  seatLining: boolean;
  seatsDivided: 'Divididos' | 'Corrido' | 'Ambos' | '';
  stitchingType: 'Sobrecostura' | 'Normal' | 'Francesa' | '';
  stitchingDetail: string;
  backCushionsType: 'Sueltos' | 'Unidos' | '';
  backStructure: 'Recto' | 'Con pistola' | '';
  pistolaMeasure: string;
  backCushionsLining: boolean;
  sectionalConfig: string;
  sectionalChaseSide: 'Izquierdo' | 'Derecho' | '';
  chairTableHeight: string;
  chairFitUnderTable: boolean;
  bedSize: 'KS' | 'Cal King' | 'QS' | 'Full' | 'Individual' | '';
  bedMattressMeasure: string;
  bedMattressHeight: string;
  bedUnderDrawer: boolean;
  bedMattressTopper: 'Studio Linea' | 'Cliente' | '';
  bedMattressTopperMeasure: string;
  hasContacts: boolean;
  betweenWalls: boolean;
  floorToCeiling: boolean;
  decoCushionsNum: string;
  decoCushionsMeasure: string;
  additionalCarpentry: boolean;
  observations: string;
}

export interface Order {
  id: string;
  folio: string;
  taskId: string;
  clientName: string;
  advisor: string;
  businessUnit: BusinessUnit;
  date: string;
  deliveryDate: string;
  items: (OrderItemTapiz | OrderItemBlinds | OrderItemLambritech | OrderItemCarpinteria | OrderItemTapiceria | OrderItemStudioLinea)[];
  archived?: boolean;
}

export interface SaleRecord {
  id: string;
  folio: string;
  taskId: string;
  clientName: string;
  advisor: string;
  businessUnit: BusinessUnit;
  saleDate: string;
  deliveryDate: string;
  totalQuoted: number;
  totalQuotedInstall?: number;
  totalAdvance: number;
  totalLiquidation: number;
  concept: 'Anticipo' | 'Liquidacion';
  saleType?: SaleType;
}

export interface InventoryItem {
  id: string; 
  name: string; 
  description: string; 
  unitPrice: number; 
  stock: number; 
  storeStock?: number; 
  reorderLevel: number; 
  backgroundTimeDays: number; 
  reorderQty: number; 
  restockDate?: string; 
  lastUpdated: string;
}

export type TriState = boolean | 'x' | null;

export interface OperativeRow {
  id: string;
  folio: string;
  asesor: string;
  cliente: string;
  archived?: boolean;
}

export interface TapizRow extends OperativeRow {
  fechaVenta: string;
  fechaEntrega: string;
  qty: number;
  solicitarSpecs: TriState;
  eta: string;
  instProgram: string;
  matEntregado: TriState;
  recordatorio: TriState;
  cobranza: TriState;
}

export interface BlindsRow extends OperativeRow {
  fechaVenta: string;
  prod: string;
  levantamiento: TriState;
  ordenCerrada: TriState;
  eta: string;
  instProg: string;
  planchada: string;
  specs: TriState;
  rec: TriState;
  cobranza: TriState;
}

export interface StudioLineaRow extends OperativeRow {
  proyecto: string;
  levant: TriState;
  diseno: TriState;
  pptx: TriState;
  coti: TriState;
  presentacion: string;
  cobranza: TriState;
}

export interface StudioEjecucionRow extends OperativeRow {
  saleType: SaleType;
  units: string[];
  status: string;
  deliveryDate: string;
}

export interface TapiceriaRow extends OperativeRow {
  levantamiento: TriState;
  telaFabrica: TriState;
  planoAprov: TriState;
  revisionKarla: TriState;
  especial: TriState; 
  carpi: TriState;
  fechaAnticipo: string;
  fechaEntrega: string;
  etapa: string;
}

export interface CarpRow extends OperativeRow {
  specsModelo: TriState;
  bom1: TriState;
  levantam: TriState;
  inicioModelo: TriState;
  revKarla1: TriState;
  revLarry1: TriState;
  modeloFinal: TriState;
  revCompaneras: TriState;
  revKarla2: TriState;
  revLarry2: TriState;
  bom2: TriState;
  inicioPianos: TriState;
  revKL1: TriState;
  pianosFin: TriState;
  revKL2: TriState;
  anticipo: TriState;
  diasSpecs: TriState;
  diasAnti: TriState;
  diasPianos: TriState;
  etd: TriState;
  cloud: TriState;
  revKL3: TriState;
  envPago: TriState;
  pagado: TriState;
  recepcion: TriState;
  confirmar: TriState;
  notes?: string;
}

export interface LambRow extends OperativeRow {
  fechaVenta: string;
  qty: string;
  specsSolicitar: TriState;
  instProgr: string;
  specsInsta: TriState;
  recoleccion: TriState;
  recordator: TriState;
  cobranza: TriState;
}

export interface Task {
  id: string;
  title: string;
  company: string;
  product: string;
  advisor: string;
  amount: number;
  stage: Stage;
  priority: Priority;
  description?: string;
  quotationFile?: QuotationFile;
  createdAt: string;
  updatedAt: string;
  contactEmail?: string;
  lastAiInsight?: string;
  businessUnit?: string; 
  remainingBalance?: number;
  folio?: string;
  archived?: boolean;
}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  mobile: string;
  phone: string;
  addressHome: string;
  addressOffice: string;
  addressOther: string;
  projects: string;
}

export interface ColumnType {
  id: Stage;
  title: string;
  color: string;
}

export interface Advisor {
  name: string;
  abbr: string;
}
