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
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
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
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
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
function _ts_generator(thisArg, body) {
    var f, y, t, _ = {
        label: 0,
        sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    }, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
        return this;
    }), g;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(g && (g = 0, op[0] && (_ = 0)), _)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}
import { calculateRemainingBalance, calculateTotalPaid, formatCurrency, formatDate, getDebtStatus } from '@/lib/helpers';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { addPayment } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { DollarSign, Landmark, List, ReceiptText, Target } from 'lucide-react';
var paymentSchema = z.object({
    amount: z.coerce.number().positive({
        message: 'Jumlah pembayaran harus positif.'
    })
});
export default function BorrowerProfileClient(param) {
    var initialBorrower = param.initialBorrower;
    var _useState = _sliced_to_array(useState(initialBorrower), 2), borrower = _useState[0], setBorrower = _useState[1];
    var toast = useToast().toast;
    var totalPaid = calculateTotalPaid(borrower.payments);
    var remainingBalance = calculateRemainingBalance(borrower.loanAmount, borrower.payments);
    var status = getDebtStatus(borrower.loanAmount, borrower.payments);
    var progress = totalPaid / borrower.loanAmount * 100;
    var form = useForm({
        resolver: zodResolver(paymentSchema),
        defaultValues: {
            amount: 0
        }
    });
    var onSubmitPayment = function(values) {
        return _async_to_generator(function() {
            var updatedBorrower, error;
            return _ts_generator(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (values.amount > remainingBalance) {
                            form.setError('amount', {
                                type: 'manual',
                                message: 'Pembayaran melebihi sisa tunggakan.'
                            });
                            return [
                                2
                            ];
                        }
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            3,
                            ,
                            4
                        ]);
                        return [
                            4,
                            addPayment(borrower.id, values.amount)
                        ];
                    case 2:
                        updatedBorrower = _state.sent();
                        if (updatedBorrower) {
                            setBorrower(_object_spread({}, updatedBorrower));
                            toast({
                                variant: 'success',
                                title: 'Pembayaran Berhasil',
                                description: "Pembayaran sebesar ".concat(formatCurrency(values.amount), " telah dicatat.")
                            });
                            form.reset({
                                amount: 0
                            });
                        }
                        return [
                            3,
                            4
                        ];
                    case 3:
                        error = _state.sent();
                        toast({
                            variant: 'destructive',
                            title: 'Gagal',
                            description: 'Terjadi kesalahan saat mencatat pembayaran.'
                        });
                        return [
                            3,
                            4
                        ];
                    case 4:
                        return [
                            2
                        ];
                }
            });
        })();
    };
    return /*#__PURE__*/ React.createElement("div", {
        className: "space-y-6"
    }, /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement("div", {
        className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
    }, /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement(CardTitle, {
        className: "text-3xl font-bold"
    }, borrower.name), /*#__PURE__*/ React.createElement(CardDescription, null, "Pinjaman awal pada ", formatDate(borrower.loanDate))), /*#__PURE__*/ React.createElement(Badge, {
        className: "text-base w-fit px-4 py-2",
        variant: status === 'Lunas' ? 'default' : 'destructive'
    }, status))), /*#__PURE__*/ React.createElement(CardContent, {
        className: "grid gap-6"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "grid md:grid-cols-3 gap-6"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "flex items-center gap-4 rounded-lg border p-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "bg-primary/10 p-3 rounded-full"
    }, /*#__PURE__*/ React.createElement(Landmark, {
        className: "h-6 w-6 text-primary"
    })), /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground"
    }, "Total Pinjaman"), /*#__PURE__*/ React.createElement("p", {
        className: "text-lg font-semibold"
    }, formatCurrency(borrower.loanAmount)))), /*#__PURE__*/ React.createElement("div", {
        className: "flex items-center gap-4 rounded-lg border p-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "bg-green-500/10 p-3 rounded-full"
    }, /*#__PURE__*/ React.createElement(ReceiptText, {
        className: "h-6 w-6 text-green-500"
    })), /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground"
    }, "Total Dibayar"), /*#__PURE__*/ React.createElement("p", {
        className: "text-lg font-semibold"
    }, formatCurrency(totalPaid)))), /*#__PURE__*/ React.createElement("div", {
        className: "flex items-center gap-4 rounded-lg border p-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "bg-destructive/10 p-3 rounded-full"
    }, /*#__PURE__*/ React.createElement(DollarSign, {
        className: "h-6 w-6 text-destructive"
    })), /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground"
    }, "Sisa Tunggakan"), /*#__PURE__*/ React.createElement("p", {
        className: "text-lg font-semibold"
    }, formatCurrency(remainingBalance))))), /*#__PURE__*/ React.createElement("div", {
        className: "flex items-start gap-4 rounded-lg border p-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "bg-accent/10 p-3 rounded-full mt-1"
    }, /*#__PURE__*/ React.createElement(Target, {
        className: "h-6 w-6 text-accent"
    })), /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground"
    }, "Tujuan Pinjaman"), /*#__PURE__*/ React.createElement("p", {
        className: "text-lg font-semibold"
    }, borrower.loanPurpose)))), /*#__PURE__*/ React.createElement(CardFooter, null, /*#__PURE__*/ React.createElement(Progress, {
        value: progress,
        className: "h-2"
    }))), /*#__PURE__*/ React.createElement("div", {
        className: "grid gap-6 lg:grid-cols-5"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "lg:col-span-3"
    }, /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement("div", {
        className: "flex items-center gap-2"
    }, /*#__PURE__*/ React.createElement(List, {
        className: "h-5 w-5"
    }), /*#__PURE__*/ React.createElement(CardTitle, null, "Riwayat Pembayaran"))), /*#__PURE__*/ React.createElement(CardContent, null, borrower.payments.length > 0 ? /*#__PURE__*/ React.createElement(Table, null, /*#__PURE__*/ React.createElement(TableHeader, null, /*#__PURE__*/ React.createElement(TableRow, null, /*#__PURE__*/ React.createElement(TableHead, null, "Tanggal"), /*#__PURE__*/ React.createElement(TableHead, {
        className: "text-right"
    }, "Jumlah"))), /*#__PURE__*/ React.createElement(TableBody, null, _to_consumable_array(borrower.payments).reverse().map(function(payment) {
        return /*#__PURE__*/ React.createElement(TableRow, {
            key: payment.id
        }, /*#__PURE__*/ React.createElement(TableCell, null, formatDate(payment.date)), /*#__PURE__*/ React.createElement(TableCell, {
            className: "text-right font-medium"
        }, formatCurrency(payment.amount)));
    }))) : /*#__PURE__*/ React.createElement("p", {
        className: "text-center text-muted-foreground py-8"
    }, "Belum ada pembayaran.")))), /*#__PURE__*/ React.createElement("div", {
        className: "lg:col-span-2"
    }, /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement(CardTitle, null, "Tambah Pembayaran"), /*#__PURE__*/ React.createElement(CardDescription, null, "Catat pembayaran cicilan baru.")), /*#__PURE__*/ React.createElement(CardContent, null, /*#__PURE__*/ React.createElement(Form, form, /*#__PURE__*/ React.createElement("form", {
        onSubmit: form.handleSubmit(onSubmitPayment),
        className: "space-y-4"
    }, /*#__PURE__*/ React.createElement(FormField, {
        control: form.control,
        name: "amount",
        render: function(param) {
            var field = param.field;
            return /*#__PURE__*/ React.createElement(FormItem, null, /*#__PURE__*/ React.createElement(FormLabel, null, "Jumlah Pembayaran (Rp)"), /*#__PURE__*/ React.createElement(FormControl, null, /*#__PURE__*/ React.createElement(Input, _object_spread_props(_object_spread({
                type: "number",
                placeholder: "Masukkan jumlah"
            }, field), {
                disabled: status === 'Lunas'
            }))), /*#__PURE__*/ React.createElement(FormMessage, null));
        }
    }), /*#__PURE__*/ React.createElement(Button, {
        type: "submit",
        className: "w-full",
        disabled: status === 'Lunas' || form.formState.isSubmitting
    }, form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Pembayaran'))))))));
}

