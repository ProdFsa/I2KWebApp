export interface ShipmentSearch {
    mawb: string;
    hawb: string;
    ataFrom: string;
    ataTo: string;
    etaFrom: string;
    etaTo: string;
    actualFrom: string;
    actualTo: string;
    csrName: string;
    ediStatus: string;
    ediReadyFrom: string;
    ediReadyTo: string;
    vipAccount: string;
    carrierCode: string;
    flightNumber: string;
    consigneeName: string;
    shipperName: string;
}

export interface Shipment {
    hawb: string;
    ataDate: string;
    ediHawbPiece: number;
    ediHawbWeight: number;
    shipper: string;
    consignee: string;
    csr: string;
    ediStatus: string;
    noticeDate: string;
}