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
import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useToast } from '@/hooks/use-toast';
export default function PinSetupDialog(param) {
    var isOpen = param.isOpen, setIsOpen = param.setIsOpen, onPinSaved = param.onPinSaved, onPinRemoved = param.onPinRemoved;
    var toast = useToast().toast;
    var _useState = _sliced_to_array(useState('options'), 2), stage = _useState[0], setStage = _useState[1];
    var _useState1 = _sliced_to_array(useState(null), 2), currentPin = _useState1[0], setCurrentPin = _useState1[1];
    var _useState2 = _sliced_to_array(useState([
        '',
        '',
        '',
        ''
    ]), 2), pin = _useState2[0], setPin = _useState2[1];
    var _useState3 = _sliced_to_array(useState([
        '',
        '',
        '',
        ''
    ]), 2), newPin = _useState3[0], setNewPin = _useState3[1];
    var _useState4 = _sliced_to_array(useState(''), 2), error = _useState4[0], setError = _useState4[1];
    var _useState5 = _sliced_to_array(useState(false), 2), isSubmitting = _useState5[0], setIsSubmitting = _useState5[1];
    var inputsRef = useRef([]);
    useEffect(function() {
        if (isOpen) {
            var savedPin = localStorage.getItem('appPin');
            setCurrentPin(savedPin);
            setStage(savedPin ? 'options' : 'create');
            setError('');
            setPin([
                '',
                '',
                '',
                ''
            ]);
            setNewPin([
                '',
                '',
                '',
                ''
            ]);
        }
    }, [
        isOpen
    ]);
    var handleInputChange = function(index, value, setter) {
        if (!/^[0-9]$/.test(value) && value !== '') return;
        var newPinArray = _to_consumable_array(stage === 'create' || stage === 'confirm' ? newPin : pin);
        newPinArray[index] = value;
        setter(newPinArray);
        if (value && index < 3) {
            var _inputsRef_current_;
            (_inputsRef_current_ = inputsRef.current[index + 1]) === null || _inputsRef_current_ === void 0 ? void 0 : _inputsRef_current_.focus();
        }
    };
    var handleKeyDown = function(e, index) {
        var currentPinArray = stage === 'create' || stage === 'confirm' ? newPin : pin;
        if (e.key === 'Backspace' && !currentPinArray[index] && index > 0) {
            var _inputsRef_current_;
            (_inputsRef_current_ = inputsRef.current[index - 1]) === null || _inputsRef_current_ === void 0 ? void 0 : _inputsRef_current_.focus();
        }
    };
    var resetPins = function() {
        var _inputsRef_current_;
        setPin([
            '',
            '',
            '',
            ''
        ]);
        setNewPin([
            '',
            '',
            '',
            ''
        ]);
        setError('');
        (_inputsRef_current_ = inputsRef.current[0]) === null || _inputsRef_current_ === void 0 ? void 0 : _inputsRef_current_.focus();
    };
    var handleVerification = function() {
        var enteredPin = pin.join('');
        if (enteredPin === currentPin) {
            toast({
                title: "PIN Terverifikasi",
                description: "Silakan buat PIN baru Anda."
            });
            setStage('create');
            resetPins();
        } else {
            setError('PIN lama salah. Coba lagi.');
            resetPins();
        }
    };
    var handleCreatePin = function() {
        var _inputsRef_current_;
        setStage('confirm');
        setPin(newPin); // Store the first entered pin
        setNewPin([
            '',
            '',
            '',
            ''
        ]);
        setError('');
        (_inputsRef_current_ = inputsRef.current[0]) === null || _inputsRef_current_ === void 0 ? void 0 : _inputsRef_current_.focus();
    };
    var handleConfirmPin = function() {
        var firstPin = pin.join('');
        var confirmedPin = newPin.join('');
        if (firstPin === confirmedPin) {
            localStorage.setItem('appPin', confirmedPin);
            onPinSaved();
            toast({
                title: "PIN Berhasil Disimpan!",
                description: "Aplikasi Anda sekarang dilindungi PIN."
            });
            setIsOpen(false);
        } else {
            setError("PIN tidak cocok. Silakan coba lagi.");
            setStage('create');
            resetPins();
        }
    };
    var handleRemovePin = function() {
        localStorage.removeItem('appPin');
        onPinRemoved();
        toast({
            variant: 'info',
            title: "PIN Dihapus",
            description: "Keamanan PIN telah dinonaktifkan."
        });
        setIsOpen(false);
    };
    var getTitle = function() {
        switch(stage){
            case 'options':
                return 'Opsi Keamanan PIN';
            case 'verify':
                return 'Verifikasi PIN Lama';
            case 'create':
                return 'Buat PIN Baru';
            case 'confirm':
                return 'Konfirmasi PIN Baru';
        }
    };
    var getDescription = function() {
        switch(stage){
            case 'options':
                return 'Apa yang ingin Anda lakukan dengan PIN Anda?';
            case 'verify':
                return 'Masukkan PIN lama Anda untuk melanjutkan.';
            case 'create':
                return 'Masukkan 4-digit PIN baru Anda.';
            case 'confirm':
                return 'Masukkan kembali PIN baru Anda untuk konfirmasi.';
        }
    };
    var renderContent = function() {
        if (stage === 'options') {
            return /*#__PURE__*/ React.createElement("div", {
                className: "space-y-4"
            }, /*#__PURE__*/ React.createElement(Button, {
                className: "w-full",
                onClick: function() {
                    setStage('verify');
                    resetPins();
                }
            }, "Ubah PIN"), /*#__PURE__*/ React.createElement(Button, {
                className: "w-full",
                variant: "destructive",
                onClick: handleRemovePin
            }, "Hapus PIN"));
        }
        var activePin = stage === 'confirm' ? newPin : stage === 'create' ? newPin : pin;
        var pinSetter = stage === 'confirm' ? setNewPin : stage === 'create' ? setNewPin : setPin;
        var isPinComplete = activePin.every(function(d) {
            return d !== '';
        });
        var onSubmit = function() {
            if (!isPinComplete) return;
            if (stage === 'verify') handleVerification();
            if (stage === 'create') handleCreatePin();
            if (stage === 'confirm') handleConfirmPin();
        };
        return /*#__PURE__*/ React.createElement("form", {
            onSubmit: function(e) {
                e.preventDefault();
                onSubmit();
            }
        }, /*#__PURE__*/ React.createElement("div", {
            className: "flex justify-center gap-2 sm:gap-4 mb-4"
        }, activePin.map(function(digit, index) {
            return /*#__PURE__*/ React.createElement(Input, {
                key: index,
                ref: function(el) {
                    return inputsRef.current[index] = el;
                },
                type: "password",
                inputMode: "numeric",
                maxLength: 1,
                value: digit,
                onChange: function(e) {
                    return handleInputChange(index, e.target.value, pinSetter);
                },
                onKeyDown: function(e) {
                    return handleKeyDown(e, index);
                },
                className: "h-14 w-12 text-center text-2xl font-bold"
            });
        })), error && /*#__PURE__*/ React.createElement("p", {
            className: "text-destructive text-center text-sm mb-4"
        }, error), /*#__PURE__*/ React.createElement(DialogFooter, {
            className: "mt-6"
        }, stage !== 'create' && /*#__PURE__*/ React.createElement(Button, {
            type: "button",
            variant: "ghost",
            onClick: function() {
                return setStage(currentPin ? 'options' : 'create');
            }
        }, "Kembali"), /*#__PURE__*/ React.createElement(Button, {
            type: "submit",
            disabled: !isPinComplete
        }, "Lanjut")));
    };
    return /*#__PURE__*/ React.createElement(Dialog, {
        open: isOpen,
        onOpenChange: setIsOpen
    }, /*#__PURE__*/ React.createElement(DialogContent, {
        className: "sm:max-w-md"
    }, /*#__PURE__*/ React.createElement(DialogHeader, null, /*#__PURE__*/ React.createElement(DialogTitle, null, getTitle()), /*#__PURE__*/ React.createElement(DialogDescription, null, getDescription())), /*#__PURE__*/ React.createElement("div", {
        className: "py-4"
    }, renderContent())));
}

