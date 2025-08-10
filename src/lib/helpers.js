export var formatCurrency = function(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
};
export var formatDate = function(date) {
    return new Intl.DateTimeFormat('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
};
export var calculateTotalPaid = function(payments) {
    return payments.reduce(function(acc, payment) {
        return acc + payment.amount;
    }, 0);
};
export var calculateRemainingBalance = function(loanAmount, payments) {
    var totalPaid = calculateTotalPaid(payments);
    return loanAmount - totalPaid;
};
export var getDebtStatus = function(loanAmount, payments) {
    var remainingBalance = calculateRemainingBalance(loanAmount, payments);
    return remainingBalance <= 0 ? 'Lunas' : 'Belum Lunas';
};

