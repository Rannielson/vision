package com.vision.finance.domain;

public enum TransactionType {
    INDEMNITY_PAYMENT,   // Indenizacao (Payable)
    SERVICE_PROVIDER,    // Prestador de Servico (Payable)
    DEDUCTIBLE_RECEIPT,  // Pagamento de Franquia (Receivable)
    SALVAGE_SALE,        // Venda de Salvado (Receivable)
    OTHER_EXPENSE,
    OTHER_INCOME
}
