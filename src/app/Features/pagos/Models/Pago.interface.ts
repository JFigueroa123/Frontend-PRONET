export interface PagoRequestI {
  strPin: string
  strIdentificador01: string
  strIdentificador02: string
  strIdentificador03: string
  dblCashAmount: number
}


export interface PagoResponseI {
  dblCashAmount: number
  dblCommissionFee: number
  strAutorizationCode: any
  strName: any
  strResponseCode: any
  strResponseMessage: any
}
