import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { calculateRemainingBalance, formatCurrency, formatDate, getDebtStatus } from '@/lib/helpers';
import Link from 'next/link';
import { Progress } from './ui/progress';
import { ArrowRight } from 'lucide-react';
export default function BorrowerCard(param) {
    var borrower = param.borrower;
    var remainingBalance = calculateRemainingBalance(borrower.loanAmount, borrower.payments);
    var status = getDebtStatus(borrower.loanAmount, borrower.payments);
    var progress = (borrower.loanAmount - remainingBalance) / borrower.loanAmount * 100;
    return /*#__PURE__*/ React.createElement(Link, {
        href: "/borrowers/".concat(borrower.id),
        className: "group"
    }, /*#__PURE__*/ React.createElement(Card, {
        className: "h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:border-primary"
    }, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement("div", {
        className: "flex justify-between items-start"
    }, /*#__PURE__*/ React.createElement(CardTitle, {
        className: "text-xl"
    }, borrower.name), /*#__PURE__*/ React.createElement(Badge, {
        variant: status === 'Lunas' ? 'secondary' : 'destructive'
    }, status)), /*#__PURE__*/ React.createElement(CardDescription, null, "Dipinjam pada ", formatDate(borrower.loanDate))), /*#__PURE__*/ React.createElement(CardContent, {
        className: "flex-grow"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "space-y-2"
    }, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground"
    }, "Sisa Tunggakan"), /*#__PURE__*/ React.createElement("p", {
        className: "text-2xl font-semibold"
    }, formatCurrency(remainingBalance)), /*#__PURE__*/ React.createElement(Progress, {
        value: progress,
        className: "h-2"
    }))), /*#__PURE__*/ React.createElement(CardFooter, null, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground flex items-center"
    }, "Lihat Detail", /*#__PURE__*/ React.createElement(ArrowRight, {
        className: "ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
    })))));
}

