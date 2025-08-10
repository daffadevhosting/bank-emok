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
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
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
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { addBorrower } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from './ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useState } from 'react';
import { id } from 'date-fns/locale';
import { Textarea } from './ui/textarea';
var formSchema = z.object({
    name: z.string().min(2, {
        message: 'Nama harus memiliki setidaknya 2 karakter.'
    }),
    loanAmount: z.coerce.number().min(1, {
        message: 'Jumlah pinjaman harus lebih dari 0.'
    }),
    loanDate: z.date({
        required_error: 'Tanggal pinjam harus diisi.'
    }),
    loanPurpose: z.string().min(5, {
        message: 'Tujuan pinjaman harus memiliki setidaknya 5 karakter.'
    })
});
export function AddDebtDialog(param) {
    var isOpen = param.isOpen, setIsOpen = param.setIsOpen, onDebtAdded = param.onDebtAdded;
    var toast = useToast().toast;
    var _useState = _sliced_to_array(useState(false), 2), isSubmitting = _useState[0], setIsSubmitting = _useState[1];
    var form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            loanAmount: 0,
            loanDate: new Date(),
            loanPurpose: ''
        }
    });
    function onSubmit(values) {
        return _async_to_generator(function() {
            var newBorrower, error;
            return _ts_generator(this, function(_state) {
                switch(_state.label){
                    case 0:
                        setIsSubmitting(true);
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            3,
                            4,
                            5
                        ]);
                        return [
                            4,
                            addBorrower(values)
                        ];
                    case 2:
                        newBorrower = _state.sent();
                        onDebtAdded(newBorrower);
                        toast({
                            variant: 'success',
                            title: 'Berhasil!',
                            description: "Hutang untuk ".concat(newBorrower.name, " berhasil ditambahkan.")
                        });
                        setIsOpen(false);
                        form.reset();
                        return [
                            3,
                            5
                        ];
                    case 3:
                        error = _state.sent();
                        toast({
                            variant: 'destructive',
                            title: 'Gagal',
                            description: 'Terjadi kesalahan saat menambahkan hutang.'
                        });
                        return [
                            3,
                            5
                        ];
                    case 4:
                        setIsSubmitting(false);
                        return [
                            7
                        ];
                    case 5:
                        return [
                            2
                        ];
                }
            });
        })();
    }
    return /*#__PURE__*/ React.createElement(Dialog, {
        open: isOpen,
        onOpenChange: setIsOpen
    }, /*#__PURE__*/ React.createElement(DialogContent, {
        className: "sm:max-w-[425px]"
    }, /*#__PURE__*/ React.createElement(DialogHeader, null, /*#__PURE__*/ React.createElement(DialogTitle, null, "Tambah Hutang Baru"), /*#__PURE__*/ React.createElement(DialogDescription, null, "Isi detail peminjam dan jumlah hutang di bawah ini.")), /*#__PURE__*/ React.createElement(Form, form, /*#__PURE__*/ React.createElement("form", {
        onSubmit: form.handleSubmit(onSubmit),
        className: "space-y-4 py-4"
    }, /*#__PURE__*/ React.createElement(FormField, {
        control: form.control,
        name: "name",
        render: function(param) {
            var field = param.field;
            return /*#__PURE__*/ React.createElement(FormItem, null, /*#__PURE__*/ React.createElement(FormLabel, null, "Nama Peminjam"), /*#__PURE__*/ React.createElement(FormControl, null, /*#__PURE__*/ React.createElement(Input, _object_spread({
                placeholder: "cth. Budi Santoso"
            }, field))), /*#__PURE__*/ React.createElement(FormMessage, null));
        }
    }), /*#__PURE__*/ React.createElement(FormField, {
        control: form.control,
        name: "loanAmount",
        render: function(param) {
            var field = param.field;
            return /*#__PURE__*/ React.createElement(FormItem, null, /*#__PURE__*/ React.createElement(FormLabel, null, "Jumlah Pinjaman (Rp)"), /*#__PURE__*/ React.createElement(FormControl, null, /*#__PURE__*/ React.createElement(Input, _object_spread({
                type: "number",
                placeholder: "cth. 500000"
            }, field))), /*#__PURE__*/ React.createElement(FormMessage, null));
        }
    }), /*#__PURE__*/ React.createElement(FormField, {
        control: form.control,
        name: "loanPurpose",
        render: function(param) {
            var field = param.field;
            return /*#__PURE__*/ React.createElement(FormItem, null, /*#__PURE__*/ React.createElement(FormLabel, null, "Tujuan Pinjaman"), /*#__PURE__*/ React.createElement(FormControl, null, /*#__PURE__*/ React.createElement(Textarea, _object_spread({
                placeholder: "cth. Modal usaha"
            }, field))), /*#__PURE__*/ React.createElement(FormMessage, null));
        }
    }), /*#__PURE__*/ React.createElement(FormField, {
        control: form.control,
        name: "loanDate",
        render: function(param) {
            var field = param.field;
            return /*#__PURE__*/ React.createElement(FormItem, {
                className: "flex flex-col"
            }, /*#__PURE__*/ React.createElement(FormLabel, null, "Tanggal Pinjam"), /*#__PURE__*/ React.createElement(Popover, null, /*#__PURE__*/ React.createElement(PopoverTrigger, {
                asChild: true
            }, /*#__PURE__*/ React.createElement(FormControl, null, /*#__PURE__*/ React.createElement(Button, {
                variant: 'outline',
                className: cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')
            }, field.value ? format(field.value, 'PPP', {
                locale: id
            }) : /*#__PURE__*/ React.createElement("span", null, "Pilih tanggal"), /*#__PURE__*/ React.createElement(CalendarIcon, {
                className: "ml-auto h-4 w-4 opacity-50"
            })))), /*#__PURE__*/ React.createElement(PopoverContent, {
                className: "w-auto p-0",
                align: "start"
            }, /*#__PURE__*/ React.createElement(Calendar, {
                mode: "single",
                selected: field.value,
                onSelect: field.onChange,
                disabled: function(date) {
                    return date > new Date() || date < new Date('1900-01-01');
                },
                initialFocus: true
            }))), /*#__PURE__*/ React.createElement(FormMessage, null));
        }
    }), /*#__PURE__*/ React.createElement(DialogFooter, null, /*#__PURE__*/ React.createElement(Button, {
        type: "button",
        variant: "ghost",
        onClick: function() {
            return setIsOpen(false);
        }
    }, "Batal"), /*#__PURE__*/ React.createElement(Button, {
        type: "submit",
        disabled: isSubmitting
    }, isSubmitting ? 'Menyimpan...' : 'Simpan'))))));
}

