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
function _instanceof(left, right) {
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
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
import { useState, useRef, useEffect, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Upload, Download, Share2, Save, Pencil, Lock, Unlock, TrendingUp, TrendingDown } from 'lucide-react';
import { getBorrowers } from '@/lib/data';
import { formatCurrency } from '@/lib/helpers';
import UserProfileSetup from '@/components/user-profile-setup';
import PinSetupDialog from '@/components/pin-setup-dialog';
export default function SettingsPage() {
    var toast = useToast().toast;
    var fileInputRef = useRef(null);
    var _useState = _sliced_to_array(useState([]), 2), borrowers = _useState[0], setBorrowers = _useState[1];
    var _useState1 = _sliced_to_array(useState(0), 2), initialCapital = _useState1[0], setInitialCapital = _useState1[1];
    var _useState2 = _sliced_to_array(useState(false), 2), isSaving = _useState2[0], setIsSaving = _useState2[1];
    var _useState3 = _sliced_to_array(useState(null), 2), userProfile = _useState3[0], setUserProfile = _useState3[1];
    var _useState4 = _sliced_to_array(useState(false), 2), isEditingProfile = _useState4[0], setIsEditingProfile = _useState4[1];
    var _useState5 = _sliced_to_array(useState(false), 2), isPinSetupOpen = _useState5[0], setIsPinSetupOpen = _useState5[1];
    var _useState6 = _sliced_to_array(useState(false), 2), hasPin = _useState6[0], setHasPin = _useState6[1];
    useEffect(function() {
        var loadData = function loadData() {
            return _async_to_generator(function() {
                var allBorrowers;
                return _ts_generator(this, function(_state) {
                    switch(_state.label){
                        case 0:
                            return [
                                4,
                                getBorrowers()
                            ];
                        case 1:
                            allBorrowers = _state.sent();
                            setBorrowers(allBorrowers);
                            return [
                                2
                            ];
                    }
                });
            })();
        };
        loadData();
        var savedCapital = localStorage.getItem('initialCapital');
        if (savedCapital) {
            setInitialCapital(Number(savedCapital));
        }
        var storedProfile = localStorage.getItem('userProfile');
        if (storedProfile) {
            setUserProfile(JSON.parse(storedProfile));
        }
        var storedPin = localStorage.getItem('appPin');
        setHasPin(!!storedPin);
    }, []);
    var handleProfileSaved = function(profile) {
        setUserProfile(profile);
        setInitialCapital(profile.initialCapital);
        setIsEditingProfile(false);
        toast({
            variant: "success",
            title: "Profil Diperbarui",
            description: "Informasi profil Anda berhasil disimpan."
        });
    };
    var _useMemo = useMemo(function() {
        var totalLoaned = borrowers.reduce(function(acc, b) {
            return acc + b.loanAmount;
        }, 0);
        var totalPaid = borrowers.reduce(function(acc, b) {
            return acc + b.payments.reduce(function(pAcc, p) {
                return pAcc + p.amount;
            }, 0);
        }, 0);
        return {
            totalLoaned: totalLoaned,
            totalPaid: totalPaid
        };
    }, [
        borrowers
    ]), totalLoaned = _useMemo.totalLoaned, totalPaid = _useMemo.totalPaid;
    var profit = totalPaid; // Profit dihitung dari total yang sudah dibayar kembali
    var currentCapital = initialCapital - totalLoaned + totalPaid;
    var handleBackup = function() {
        try {
            var dataToBackup = {
                borrowers: borrowers,
                initialCapital: initialCapital,
                userProfile: userProfile
            };
            var dataStr = JSON.stringify(dataToBackup, null, 2);
            var blob = new Blob([
                dataStr
            ], {
                type: 'application/json'
            });
            var url = URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.href = url;
            var a = new Date();
            var date = "".concat(a.getFullYear(), "-").concat((a.getMonth() + 1).toString().padStart(2, '0'), "-").concat(a.getDate().toString().padStart(2, '0'));
            link.download = "kredito-backup-".concat(date, ".krt");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            toast({
                variant: "success",
                title: 'Backup Berhasil',
                description: 'Data Anda telah diunduh sebagai file .krt.'
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Backup Gagal',
                description: 'Terjadi kesalahan saat membuat file backup.'
            });
        }
    };
    var handleImportClick = function() {
        var _fileInputRef_current;
        (_fileInputRef_current = fileInputRef.current) === null || _fileInputRef_current === void 0 ? void 0 : _fileInputRef_current.click();
    };
    var handleFileChange = function(event) {
        var _event_target_files;
        var file = (_event_target_files = event.target.files) === null || _event_target_files === void 0 ? void 0 : _event_target_files[0];
        if (file) {
            if (!file.name.endsWith('.krt')) {
                toast({
                    variant: 'destructive',
                    title: 'Format File Salah',
                    description: 'Harap pilih file backup .krt yang valid.'
                });
                return;
            }
            var reader = new FileReader();
            reader.onload = function(e) {
                return _async_to_generator(function() {
                    var _e_target, text, importedData, message;
                    return _ts_generator(this, function(_state) {
                        try {
                            ;
                            text = (_e_target = e.target) === null || _e_target === void 0 ? void 0 : _e_target.result;
                            importedData = JSON.parse(text);
                            if (importedData.borrowers && Array.isArray(importedData.borrowers)) {
                                // A more robust validation would be needed here in a real app
                                // For now, we trust the structure
                                localStorage.setItem('borrowers', JSON.stringify(importedData.borrowers));
                                setBorrowers(importedData.borrowers);
                                if (importedData.initialCapital) {
                                    setInitialCapital(importedData.initialCapital);
                                    localStorage.setItem('initialCapital', String(importedData.initialCapital));
                                }
                                if (importedData.userProfile) {
                                    setUserProfile(importedData.userProfile);
                                    localStorage.setItem('userProfile', JSON.stringify(importedData.userProfile));
                                }
                                toast({
                                    variant: "success",
                                    title: 'Import Berhasil',
                                    description: 'Data telah berhasil dipulihkan. Muat ulang halaman jika perlu.'
                                });
                            // Consider window.location.reload() for simplicity
                            } else {
                                throw new Error('File backup tidak berisi data peminjam yang valid.');
                            }
                        } catch (error) {
                            message = 'Terjadi kesalahan saat memproses file.';
                            if (_instanceof(error, Error)) {
                                message = error.message;
                            }
                            toast({
                                variant: 'destructive',
                                title: 'Import Gagal',
                                description: message
                            });
                        }
                        return [
                            2
                        ];
                    });
                })();
            };
            reader.readAsText(file);
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };
    var handleShare = function() {
        return _async_to_generator(function() {
            var error, error1;
            return _ts_generator(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (!navigator.share) return [
                            3,
                            5
                        ];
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
                            navigator.share({
                                title: 'Kredito - Aplikasi Pencatat Hutang',
                                text: 'Coba Kredito untuk mengelola hutang piutang dengan mudah!',
                                url: window.location.origin
                            })
                        ];
                    case 2:
                        _state.sent();
                        toast({
                            variant: "info",
                            title: 'Aplikasi Dibagikan',
                            description: 'Terima kasih telah merekomendasikan Kredito!'
                        });
                        return [
                            3,
                            4
                        ];
                    case 3:
                        error = _state.sent();
                        return [
                            3,
                            4
                        ];
                    case 4:
                        return [
                            3,
                            8
                        ];
                    case 5:
                        _state.trys.push([
                            5,
                            7,
                            ,
                            8
                        ]);
                        return [
                            4,
                            navigator.clipboard.writeText(window.location.origin)
                        ];
                    case 6:
                        _state.sent();
                        toast({
                            variant: "info",
                            title: 'Link Disalin',
                            description: 'Link aplikasi telah disalin ke clipboard.'
                        });
                        return [
                            3,
                            8
                        ];
                    case 7:
                        error1 = _state.sent();
                        toast({
                            variant: 'destructive',
                            title: 'Gagal Menyalin',
                            description: 'Browser Anda tidak mendukung fitur ini.'
                        });
                        return [
                            3,
                            8
                        ];
                    case 8:
                        return [
                            2
                        ];
                }
            });
        })();
    };
    var handleSaveCapital = function() {
        setIsSaving(true);
        try {
            localStorage.setItem('initialCapital', String(initialCapital));
            if (userProfile) {
                var updatedProfile = _object_spread_props(_object_spread({}, userProfile), {
                    initialCapital: initialCapital
                });
                localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
                setUserProfile(updatedProfile);
            }
            toast({
                variant: "success",
                title: 'Modal Disimpan',
                description: "Modal awal berhasil diperbarui: ".concat(formatCurrency(initialCapital))
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Gagal Menyimpan',
                description: 'Tidak dapat menyimpan modal awal.'
            });
        } finally{
            setIsSaving(false);
        }
    };
    var handlePinSaved = function() {
        setHasPin(true);
        setIsPinSetupOpen(false);
    };
    if (isEditingProfile) {
        return /*#__PURE__*/ React.createElement(UserProfileSetup, {
            onProfileSaved: handleProfileSaved,
            existingProfile: userProfile !== null && userProfile !== void 0 ? userProfile : undefined
        });
    }
    return /*#__PURE__*/ React.createElement(React.Fragment, null, /*#__PURE__*/ React.createElement("div", {
        className: "max-w-2xl mx-auto space-y-8"
    }, /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement("h1", {
        className: "text-3xl font-bold tracking-tight"
    }, "Pengaturan"), /*#__PURE__*/ React.createElement("p", {
        className: "text-muted-foreground"
    }, "Kelola data aplikasi dan preferensi Anda.")), userProfile && /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement("div", {
        className: "flex justify-between items-center"
    }, /*#__PURE__*/ React.createElement("div", null, /*#__PURE__*/ React.createElement(CardTitle, null, "Profil Pengguna"), /*#__PURE__*/ React.createElement(CardDescription, null, "Informasi pemberi pinjaman.")), /*#__PURE__*/ React.createElement(Button, {
        variant: "ghost",
        size: "icon",
        onClick: function() {
            return setIsEditingProfile(true);
        }
    }, /*#__PURE__*/ React.createElement(Pencil, {
        className: "h-5 w-5"
    }), /*#__PURE__*/ React.createElement("span", {
        className: "sr-only"
    }, "Edit Profil")))), /*#__PURE__*/ React.createElement(CardContent, {
        className: "space-y-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "flex flex-col"
    }, /*#__PURE__*/ React.createElement("span", {
        className: "text-sm font-medium text-muted-foreground"
    }, "Nama"), /*#__PURE__*/ React.createElement("span", {
        className: "font-semibold"
    }, userProfile.lenderName)), /*#__PURE__*/ React.createElement("div", {
        className: "flex flex-col"
    }, /*#__PURE__*/ React.createElement("span", {
        className: "text-sm font-medium text-muted-foreground"
    }, "Alamat"), /*#__PURE__*/ React.createElement("span", {
        className: "font-semibold"
    }, userProfile.address)), /*#__PURE__*/ React.createElement("div", {
        className: "flex flex-col"
    }, /*#__PURE__*/ React.createElement("span", {
        className: "text-sm font-medium text-muted-foreground"
    }, "No. HP"), /*#__PURE__*/ React.createElement("span", {
        className: "font-semibold"
    }, userProfile.phoneNumber)))), /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement(CardTitle, null, "Keamanan"), /*#__PURE__*/ React.createElement(CardDescription, null, "Amankan aplikasi Anda dengan PIN 4-digit.")), /*#__PURE__*/ React.createElement(CardContent, null, /*#__PURE__*/ React.createElement(Button, {
        className: "w-full",
        onClick: function() {
            return setIsPinSetupOpen(true);
        }
    }, hasPin ? /*#__PURE__*/ React.createElement(Unlock, {
        className: "mr-2"
    }) : /*#__PURE__*/ React.createElement(Lock, {
        className: "mr-2"
    }), hasPin ? 'Ubah atau Hapus PIN' : 'Atur PIN Keamanan'))), /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement(CardTitle, null, "Analisis Keuangan"), /*#__PURE__*/ React.createElement(CardDescription, null, "Lacak kesehatan keuangan Anda berdasarkan modal dan transaksi.")), /*#__PURE__*/ React.createElement(CardContent, {
        className: "space-y-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "flex items-center gap-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "relative flex-1"
    }, /*#__PURE__*/ React.createElement(Label, {
        htmlFor: "initial-capital"
    }, "Modal Awal (Dapat Diedit)"), /*#__PURE__*/ React.createElement("span", {
        className: "absolute left-3 top-[2.4rem] text-sm text-muted-foreground"
    }, "Rp"), /*#__PURE__*/ React.createElement(Input, {
        id: "initial-capital",
        type: "number",
        value: initialCapital,
        onChange: function(e) {
            return setInitialCapital(Number(e.target.value));
        },
        className: "pl-10 mt-1",
        placeholder: "cth. 10000000"
    })), /*#__PURE__*/ React.createElement(Button, {
        onClick: handleSaveCapital,
        disabled: isSaving,
        className: "self-end"
    }, /*#__PURE__*/ React.createElement(Save, {
        className: "mr-2"
    }), isSaving ? 'Menyimpan...' : 'Simpan'))), /*#__PURE__*/ React.createElement(CardFooter, {
        className: "flex flex-col items-start gap-4"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "w-full space-y-2 rounded-lg border p-4"
    }, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground"
    }, "Modal Saat Ini"), /*#__PURE__*/ React.createElement("p", {
        className: "text-2xl font-bold"
    }, formatCurrency(currentCapital)), /*#__PURE__*/ React.createElement("p", {
        className: "text-xs text-muted-foreground"
    }, "(Modal Awal - Total Dipinjam + Total Kembali)")), /*#__PURE__*/ React.createElement("div", {
        className: "w-full space-y-2 rounded-lg border p-4 ".concat(profit > 0 ? 'border-green-500/50' : 'border-destructive/50')
    }, /*#__PURE__*/ React.createElement("div", {
        className: "flex items-center justify-between"
    }, /*#__PURE__*/ React.createElement("p", {
        className: "text-sm text-muted-foreground"
    }, "Total Keuntungan"), profit > 0 ? /*#__PURE__*/ React.createElement(TrendingUp, {
        className: "h-5 w-5 text-green-500"
    }) : /*#__PURE__*/ React.createElement(TrendingDown, {
        className: "h-5 w-5 text-destructive"
    })), /*#__PURE__*/ React.createElement("p", {
        className: "text-2xl font-bold ".concat(profit > 0 ? 'text-green-600' : 'text-destructive')
    }, formatCurrency(profit)), /*#__PURE__*/ React.createElement("p", {
        className: "text-xs text-muted-foreground"
    }, "(Total pembayaran cicilan yang diterima)")))), /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement(CardTitle, null, "Backup & Restore"), /*#__PURE__*/ React.createElement(CardDescription, null, "Simpan data Anda ke sebuah file atau pulihkan dari backup. File backup akan memiliki ekstensi `.krt`.")), /*#__PURE__*/ React.createElement(CardContent, {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-4"
    }, /*#__PURE__*/ React.createElement(Button, {
        variant: "outline",
        onClick: handleBackup
    }, /*#__PURE__*/ React.createElement(Download, {
        className: "mr-2"
    }), "Backup Data"), /*#__PURE__*/ React.createElement(Button, {
        onClick: handleImportClick
    }, /*#__PURE__*/ React.createElement(Upload, {
        className: "mr-2"
    }), "Import Data"), /*#__PURE__*/ React.createElement("input", {
        type: "file",
        ref: fileInputRef,
        onChange: handleFileChange,
        className: "hidden",
        accept: ".krt"
    }))), /*#__PURE__*/ React.createElement(Card, null, /*#__PURE__*/ React.createElement(CardHeader, null, /*#__PURE__*/ React.createElement(CardTitle, null, "Bagikan Aplikasi"), /*#__PURE__*/ React.createElement(CardDescription, null, "Suka dengan aplikasi ini? Bagikan dengan teman Anda!")), /*#__PURE__*/ React.createElement(CardContent, null, /*#__PURE__*/ React.createElement(Button, {
        className: "w-full",
        onClick: handleShare
    }, /*#__PURE__*/ React.createElement(Share2, {
        className: "mr-2"
    }), "Bagikan Sekarang")))), /*#__PURE__*/ React.createElement(PinSetupDialog, {
        isOpen: isPinSetupOpen,
        setIsOpen: setIsPinSetupOpen,
        onPinSaved: handlePinSaved,
        onPinRemoved: function() {
            return setHasPin(false);
        }
    }));
}

