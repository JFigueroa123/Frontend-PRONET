export interface ConsutaRequestI {
  strIdentificador01: string
  strIdentificador02: string
  strIdentificador03: string
  double_dblCashAmount: number
  strCurrency: string
}

export interface ConsutaResponseI {
  dblCashAmount: number
  dblCommissionFee: number
  strAutorizationCode: any
  strName: any
  strResponseCode: string
  strResponseMessage: string
}

