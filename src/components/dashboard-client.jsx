'use client';
import React from 'react';
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _to_consumable_array(arr) {
    return _array_without_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_spread();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle, Users } from 'lucide-react';
import BorrowerCard from '@/components/borrower-card';
import { AddDebtDialog } from '@/components/add-debt-dialog';
import DebtDistributionChart from './debt-distribution-chart';
export default function DashboardClient(param) {
    var initialBorrowers = param.initialBorrowers;
    var _useState = _sliced_to_array(useState(initialBorrowers), 2), borrowers = _useState[0], setBorrowers = _useState[1];
    var _useState1 = _sliced_to_array(useState(false), 2), isAddDialogOpen = _useState1[0], setAddDialogOpen = _useState1[1];
    var handleDebtAdded = function(newBorrower) {
        setBorrowers(function(prev) {
            return [
                newBorrower
            ].concat(_to_consumable_array(prev));
        });
    };
    var activeDebts = borrowers.filter(function(b) {
        return b.loanAmount - b.payments.reduce(function(acc, p) {
            return acc + p.amount;
        }, 0) > 0;
    });
    return /*#__PURE__*/ React.createElement("div", {
        className: "space-y-8"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    }, /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement("h1", {
        className: "text-3xl font-bold tracking-tight"
    }, "Dashboard"), /*#__PURE__*/ React.createElement("p", {
        className: "text-muted-foreground"
    }, "Selamat datang! Berikut ringkasan hutang piutang Anda.")), /*#__PURE__*/ React.createElement(Button, {
        onClick: function() {
            return setAddDialogOpen(true);
        }
    }, /*#__PURE__*/ React.createElement(PlusCircle, {
        className: "mr-2 h-4 w-4"
    }), "Tambah Hutang Baru")), activeDebts.length > 0 && /*#__PURE__*/ React.createElement(DebtDistributionChart, {
        borrowers: activeDebts
    }), /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement("h2", {
        className: "mb-4 flex items-center gap-2 text-2xl font-bold"
    }, /*#__PURE__*/ React.createElement(Users, {
        className: "h-6 w-6"
    }), "Semua Peminjam"), borrowers.length > 0 ? /*#__PURE__*/ React.createElement("div", {
        className: "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    }, borrowers.map(function(borrower) {
        return /*#__PURE__*/ React.createElement(BorrowerCard, {
            key: borrower.id,
            borrower: borrower
        });
    })) : /*#__PURE__*/ React.createElement("div", {
        className: "text-center py-12 border-2 border-dashed rounded-lg"
    }, /*#__PURE__*/ React.createElement("h3", {
        className: "text-xl font-medium"
    }, "Belum ada data hutang"), /*#__PURE__*/ React.createElement("p", {
        className: "text-muted-foreground mt-2"
    }, 'Klik "Tambah Hutang Baru" untuk memulai.'))), /*#__PURE__*/ React.createElement(AddDebtDialog, {
        isOpen: isAddDialogOpen,
        setIsOpen: setAddDialogOpen,
        onDebtAdded: handleDebtAdded
    }));
}

