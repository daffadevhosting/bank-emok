'use client';
import React from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { calculateRemainingBalance, formatCurrency } from '@/lib/helpers';
import { useMemo } from 'react';
var chartColors = [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))'
];
export default function DebtDistributionChart(param) {
    var borrowers = param.borrowers;
    var chartData = useMemo(function() {
        return borrowers.map(function(borrower, index) {
            return {
                name: borrower.name,
                debt: calculateRemainingBalance(borrower.loanAmount, borrower.payments),
                fill: chartColors[index % chartColors.length]
            };
        }).filter(function(item) {
            return item.debt > 0;
        });
    }, [
        borrowers
    ]);
    var chartConfig = useMemo(function() {
        var config = {};
        chartData.forEach(function(item) {
            config[item.name] = {
                label: item.name,
                color: item.fill
            };
        });
        return config;
    }, [
        chartData
    ]);
    var totalDebt = useMemo(function() {
        return chartData.reduce(function(acc, item) {
            return acc + item.debt;
        }, 0);
    }, [
        chartData
    ]);
    if (chartData.length === 0) {
        return null;
    }
    return /*#__PURE__*/ React.createElement(Card, {
        className: "flex flex-col"
    }, /*#__PURE__*/ React.createElement(CardHeader, {
        className: "items-center pb-0"
    }, /*#__PURE__*/ React.createElement(CardTitle, null, "Distribusi Hutang Aktif"), /*#__PURE__*/ React.createElement(CardDescription, null, "Proporsi hutang setiap peminjam")), /*#__PURE__*/ React.createElement(CardContent, {
        className: "flex-1 pb-0"
    }, /*#__PURE__*/ React.createElement(ChartContainer, {
        config: chartConfig,
        className: "mx-auto aspect-square max-h-[250px]"
    }, /*#__PURE__*/ React.createElement(PieChart, null, /*#__PURE__*/ React.createElement(ChartTooltip, {
        cursor: false,
        content: /*#__PURE__*/ React.createElement(ChartTooltipContent, {
            hideLabel: true,
            nameKey: "name",
            formatter: function(value, name) {
                return "".concat(name, ": ").concat(formatCurrency(value));
            }
        })
    }), /*#__PURE__*/ React.createElement(Pie, {
        data: chartData,
        dataKey: "debt",
        nameKey: "name",
        innerRadius: 60,
        strokeWidth: 5
    }, chartData.map(function(entry, index) {
        return /*#__PURE__*/ React.createElement(Cell, {
            key: "cell-".concat(index),
            fill: entry.fill
        });
    }))))), /*#__PURE__*/ React.createElement(CardFooter, {
        className: "flex-col gap-2 text-sm"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "flex items-center font-medium leading-none text-muted-foreground"
    }, "Total Hutang Aktif: ", /*#__PURE__*/ React.createElement("span", {
        className: "font-bold text-foreground ml-1"
    }, formatCurrency(totalDebt)))));
}

