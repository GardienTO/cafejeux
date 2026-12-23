// Généré depuis viewer.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callValue, caught, create, extend, get, getTime, isInstance, namesOf, openUrl, random, read, remove, set, toText, trace, turn, typeOf, write,
}) => [
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, t26, t27, r3;
    write(clip, "$s", []);
    write(clip, "$e", []);
    write(clip, ")PVyX", function f2() {
      return call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", this, "-g");
    });
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t1 = namesOf(r2);
    s0 = t1;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t2 = read(clip, " D(1");
    r1 = create(read(clip, "Object"));
    set(t2, "30R", r1);
    r2 = get(get(read(clip, "_global"), " D(1"), "30R");
    t3 = namesOf(r2);
    s0 = t3;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t4 = get(read(clip, " D(1"), "30R");
    r1 = create(read(clip, "Object"));
    set(t4, "_Fast", r1);
    r2 = get(get(get(read(clip, "_global"), " D(1"), "30R"), "_Fast");
    t5 = namesOf(r2);
    s0 = t5;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f3(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.NodeAccess::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "__x", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(get(read(clip, " D(1"), "30R"), "_Fast"), ",lFA}", r0);
    set(r0, "__name__", [" D(1", "30R", "_Fast", ",lFA}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "__x", null);
    set(r1, "]BUL}", function f4(r2) {
      let r3, r4, s0, r5, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.NodeAccess::resolve");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(call(get(this, "__x"), ")H2q]", r2), "7Y-7");
        if (r4 != null) {
          r5 = create(get(get(read(clip, " D(1"), "30R"), " P{M"), r4);
          call(read(clip, "$s"), "pop");
          return r5;
        } else {
          if (get(get(this, "__x"), "1Te]+") == get(read(clip, "9l{"), "(VJkK")) {
            s0 = "Document";
          } else {
            s0 = call(get(this, "__x"), "]Scx3(");
          }
          r5 = s0;
          throw toText(r5) + " is missing element " + toText(r2);
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f5(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.AttribAccess::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "__x", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(get(read(clip, " D(1"), "30R"), "_Fast"), "2MVGe", r0);
    set(r0, "__name__", [" D(1", "30R", "_Fast", "2MVGe"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "__x", null);
    set(r1, "]BUL}", function f6(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.AttribAccess::resolve");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (get(get(this, "__x"), "1Te]+") != get(read(clip, "9l{"), "(VJkK")) {
          r4 = call(get(this, "__x"), "6Y3", r2);
          if (r4 != null) {
            call(read(clip, "$s"), "pop");
            return r4;
          } else {
            throw toText(call(get(this, "__x"), "]Scx3(")) + " is missing attribute " + toText(r2);
          }
        } else {
          throw "Cannot access document attribute " + toText(r2);
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f7(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.HasAttribAccess::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "__x", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(get(read(clip, " D(1"), "30R"), "_Fast"), "8vW)0(", r0);
    set(r0, "__name__", [" D(1", "30R", "_Fast", "8vW)0("]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "__x", null);
    set(r1, "]BUL}", function f8(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.HasAttribAccess::resolve");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (get(get(this, "__x"), "1Te]+") != get(read(clip, "9l{"), "(VJkK")) {
          r4 = call(get(this, "__x"), " Ff_G", r2);
          call(read(clip, "$s"), "pop");
          return r4;
        } else {
          throw "Cannot access document attribute " + toText(r2);
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f9(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.HasNodeAccess::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "__x", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(get(read(clip, " D(1"), "30R"), "_Fast"), "(dRt]", r0);
    set(r0, "__name__", [" D(1", "30R", "_Fast", "(dRt]"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "__x", null);
    set(r1, "]BUL}", function f10(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.HasNodeAccess::resolve");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(call(get(this, "__x"), ")H2q]", r2), "1ll a");
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f11(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.NodeListAccess::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "__x", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(get(read(clip, " D(1"), "30R"), "_Fast"), "(l93c", r0);
    set(r0, "__name__", [" D(1", "30R", "_Fast", "(l93c"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "__x", null);
    set(r1, "]BUL}", function f12(r2) {
      let r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.xml._Fast.NodeListAccess::resolve");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(read(clip, "0d2T"));
        r5 = call(get(this, "__x"), ")H2q]", r2);
        while (call(r5, "1ll a")) {
          turn();
          r6 = call(r5, "7Y-7");
          call(r4, "*](", create(get(get(read(clip, " D(1"), "30R"), " P{M"), r6));
        }
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f13(r2) {
      let r3, t1, s0, r0;
      call(read(clip, "$s"), "push", "haxe.xml.Fast::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        t1 = get(r2, "1Te]+") != get(read(clip, "9l{"), "(VJkK");
        s0 = t1;
        if (t1) {
          s0 = get(r2, "1Te]+") != get(read(clip, "9l{"), "9)DM2");
        }
        if (s0) {
          throw "Invalid nodeType " + toText(get(r2, "1Te]+"));
        } else {
          set(this, "((", r2);
          set(this, "4rB7", create(get(get(get(read(clip, " D(1"), "30R"), "_Fast"), ",lFA}"), r2));
          set(this, ",y}Y2", create(get(get(get(read(clip, " D(1"), "30R"), "_Fast"), "(l93c"), r2));
          set(this, "0-)", create(get(get(get(read(clip, " D(1"), "30R"), "_Fast"), "2MVGe"), r2));
          set(this, ";x4", create(get(get(get(read(clip, " D(1"), "30R"), "_Fast"), "8vW)0("), r2));
          set(this, "4S[ a", create(get(get(get(read(clip, " D(1"), "30R"), "_Fast"), "(dRt]"), r2));
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(read(clip, " D(1"), "30R"), " P{M", r0);
    set(r0, "__name__", [" D(1", "30R", " P{M"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "0-)", null);
    set(r1, " p[2,(", null);
    set(r1, "]CpC(", function f14() {
      let v1_B, r2, r3, r0;
      call(read(clip, "$s"), "push", "haxe.xml.Fast::getElements");
      r2 = get(read(clip, "$s"), "length");
      try {
        v1_B = call(get(this, "(("), " p[2,(");
        r3 = { "1ll a": callValue(read(clip, "]6=8H("), "1ll a", v1_B), "7Y-7": function f15() {
          let r2, r3, r4, r0;
          call(read(clip, "$s"), "push", "haxe.xml.Fast::getElements@163");
          r2 = get(read(clip, "$s"), "length");
          try {
            r3 = call(v1_B, "7Y-7");
            if (r3 != null) {
              r4 = create(get(get(read(clip, " D(1"), "30R"), " P{M"), r3);
              call(read(clip, "$s"), "pop");
              return r4;
            } else {
              call(read(clip, "$s"), "pop");
              return null;
            }
          } catch (error) {
            r0 = caught(error);
            if (r2 != 1) {
              throw r0;
            } else {
              return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
            }
          }
        } };
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "7+D9-", function f16() {
      let r2, r3, r4, t1, s0, r5, r0;
      call(read(clip, "$s"), "push", "haxe.xml.Fast::getInnerData");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(get(this, "(("), "iterator");
        if (call(r3, "1ll a")) {
          r4 = call(r3, "7Y-7");
          if (call(r3, "1ll a")) {
            throw toText(call(this, "8u,1a")) + " does not only have data";
          } else {
            t1 = get(r4, "1Te]+") != get(read(clip, "9l{"), ";R{lO");
            s0 = t1;
            if (t1) {
              s0 = get(r4, "1Te]+") != get(read(clip, "9l{"), "6 moA");
            }
            if (s0) {
              throw toText(call(this, "8u,1a")) + " does not have data";
            } else {
              r5 = call(r4, "*B+7I");
              call(read(clip, "$s"), "pop");
              return r5;
            }
          }
        } else {
          throw toText(call(this, "8u,1a")) + " does not have data";
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " 46C-", function f17() {
      let r2, r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.xml.Fast::getInnerHTML");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = create(read(clip, "[vXe-"));
        r4 = call(get(this, "(("), "iterator");
        while (call(r4, "1ll a")) {
          turn();
          r5 = call(r4, "7Y-7");
          set(r3, ")", add(get(r3, ")"), call(r5, "toString")));
        }
        r4 = get(r3, ")");
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8u,1a", function f18() {
      let r2, s0, r3, r0;
      call(read(clip, "$s"), "push", "haxe.xml.Fast::getName");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(get(this, "(("), "1Te]+") == get(read(clip, "9l{"), "(VJkK")) {
          s0 = "Document";
        } else {
          s0 = call(get(this, "(("), "]Scx3(");
        }
        r3 = s0;
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ";x4", null);
    set(r1, "4S[ a", null);
    set(r1, "4;N+j", null);
    set(r1, "]EE2j", null);
    set(r1, ",D 7", null);
    set(r1, "4rB7", null);
    set(r1, ",y}Y2", null);
    set(r1, "((", null);
    r1 = create(read(clip, "Object"));
    write(clip, "[8X6+", r1);
    r2 = get(read(clip, "_global"), "flash");
    t6 = namesOf(r2);
    s0 = t6;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t7 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t7, "}ZF-m", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "display");
    t8 = namesOf(r2);
    s0 = t8;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t9 = read(clip, " D(1");
    r1 = create(read(clip, "Object"));
    set(t9, "7B", r1);
    r2 = get(get(read(clip, "_global"), " D(1"), "7B");
    t10 = namesOf(r2);
    s0 = t10;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f19() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesBuffer::new");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(this, ")", create(read(clip, "Array")));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(read(clip, " D(1"), "7B"), "987h4", r0);
    set(r0, "__name__", [" D(1", "7B", "987h4"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f20(r2) {
      let r3, r4, r5, r6, r7, t1, r8, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesBuffer::add");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(this, ")");
        r5 = get(r2, ")");
        r6 = 0;
        r7 = get(r2, "length");
        while (amount(r6) < amount(r7)) {
          turn();
          t1 = r6;
          r6 = +amount(r6) + 1;
          r8 = t1;
          call(get(this, ")"), "push", get(r5, r8));
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "{eefM", function f21(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesBuffer::addByte");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(get(this, ")"), "push", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1yJW1(", function f22(r2, r3, r4) {
      let r5, s0, r6, r7, r8, r9, t1, r10, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesBuffer::addBytes");
      r5 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r3) < 0;
        if (!(amount(r3) < 0)) {
          s0 = amount(r4) < 0;
          if (!(amount(r4) < 0)) {
            s0 = amount(add(r3, r4)) > amount(get(r2, "length"));
          }
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
        } else {
          r6 = get(this, ")");
          r7 = get(r2, ")");
          r8 = r3;
          r9 = add(r3, r4);
          while (amount(r8) < amount(r9)) {
            turn();
            t1 = r8;
            r8 = +amount(r8) + 1;
            r10 = t1;
            call(get(this, ")"), "push", get(r7, r10));
          }
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ")", null);
    set(r1, "+bF)L(", function f23() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesBuffer::getBytes");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = create(get(get(read(clip, " D(1"), "7B"), "25=0A"), get(get(this, ")"), "length"), get(this, ")"));
        set(this, ")", null);
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f24() {
    };
    set(get(read(clip, " D(1"), "7B"), " ebaE", r0);
    set(r0, "__name__", [" D(1", "7B", " ebaE"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1xzjD", null);
    set(r1, "2C+6)", function f25() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::close");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8O,=", function f26(r2) {
      let r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::read");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(get(read(clip, " D(1"), "7B"), "25=0A"), "[74p", r2);
        r5 = 0;
        while (amount(r2) > 0) {
          turn();
          r6 = call(this, "3[k;M", r4, r5, r2);
          if (r6 != 0) {
            r5 = add(r5, r6);
            r2 = amount(r2) - amount(r6);
          } else {
            throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "(YL23(");
          }
        }
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "2 78p", function f27(r2) {
      let r3, r4, r5, r6, s0, r7, r8, r9, r10, t1, r11, r0, t2, t3;
      call(read(clip, "$s"), "push", "haxe.io.Input::readAll");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (r2 == null) {
          r2 = 1 << 14;
        }
        r4 = call(get(get(read(clip, " D(1"), "7B"), "25=0A"), "[74p", r2);
        r5 = create(get(get(read(clip, " D(1"), "7B"), "987h4"));
        try {
          while (true) {
            turn();
            r6 = call(this, "3[k;M", r4, 0, r2);
            if (r6 != 0) {
              s0 = 0 < 0;
              if (!(0 < 0)) {
                s0 = amount(r6) < 0;
                if (!(amount(r6) < 0)) {
                  s0 = amount(add(0, r6)) > amount(get(r4, "length"));
                }
              }
              if (s0) {
                throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
              } else {
                r7 = get(r5, ")");
                r8 = get(r4, ")");
                r9 = 0;
                r10 = add(0, r6);
                while (amount(r9) < amount(r10)) {
                  turn();
                  t1 = r9;
                  r9 = +amount(r9) + 1;
                  r11 = t1;
                  call(get(r5, ")"), "push", get(r8, r11));
                }
              }
            } else {
              throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "(YL23(");
            }
          }
        } catch (error) {
          r0 = caught(error);
          if (callValue(read(clip, "1Z;X+"), r0, get(get(read(clip, " D(1"), "7B"), ",Y]"))) {
            r6 = r0;
            write(clip, "$e", []);
            while (!(amount(get(read(clip, "$s"), "length")) < amount(r3))) {
              turn();
              t2 = call(read(clip, "$s"), "pop");
              t3 = read(clip, "$e");
              call(t3, "unshift", t2);
            }
            call(read(clip, "$s"), "push", get(read(clip, "$e"), 0));
          } else {
            throw r0;
          }
        }
        r6 = call(r5, "+bF)L(");
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "6K3jN", function f28() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readByte");
      r2 = get(read(clip, "$s"), "length");
      try {
        throw "Not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "3[k;M", function f29(r2, r3, r4) {
      let r5, r6, r7, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readBytes");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = r4;
        r7 = get(r2, ")");
        s0 = amount(r3) < 0;
        if (!(amount(r3) < 0)) {
          s0 = amount(r4) < 0;
          if (!(amount(r4) < 0)) {
            s0 = amount(add(r3, r4)) > amount(get(r2, "length"));
          }
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
        } else {
          while (amount(r6) > 0) {
            turn();
            set(r7, r3, call(this, "6K3jN"));
            r3 = +amount(r3) + 1;
            r6 = +amount(r6) - 1;
          }
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "45YKX", function f30() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readDouble");
      r2 = get(read(clip, "$s"), "length");
      try {
        throw "Not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8d4hJ", function f31() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readFloat");
      r2 = get(read(clip, "$s"), "length");
      try {
        throw "Not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "9w85F(", function f32(r2, r3, r4) {
      let r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readFullBytes");
      r5 = get(read(clip, "$s"), "length");
      try {
        while (amount(r4) > 0) {
          turn();
          r6 = call(this, "3[k;M", r2, r3, r4);
          r3 = add(r3, r6);
          r4 = amount(r4) - amount(r6);
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "73BeH", function f33() {
      let r2, r3, r4, s0, r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readInt16");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, "6K3jN");
        r4 = call(this, "6K3jN");
        if (get(this, "1xzjD")) {
          s0 = r4 | r3 << 8;
        } else {
          s0 = r3 | r4 << 8;
        }
        r5 = s0;
        if ((r5 & 32768) == 0) {
          call(read(clip, "$s"), "pop");
          return r5;
        } else {
          r6 = amount(r5) - 65536;
          call(read(clip, "$s"), "pop");
          return r6;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "41BeH", function f34() {
      let r2, r3, r4, r5, s0, r6, r7, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readInt24");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, "6K3jN");
        r4 = call(this, "6K3jN");
        r5 = call(this, "6K3jN");
        if (get(this, "1xzjD")) {
          s0 = r5 | r4 << 8 | r3 << 16;
        } else {
          s0 = r3 | r4 << 8 | r5 << 16;
        }
        r6 = s0;
        if ((r6 & 8388608) == 0) {
          call(read(clip, "$s"), "pop");
          return r6;
        } else {
          r7 = amount(r6) - 16777216;
          call(read(clip, "$s"), "pop");
          return r7;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "2-BeH", function f35() {
      let r2, r3, r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readInt31");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1xzjD")) {
          r6 = call(this, "6K3jN");
          r5 = call(this, "6K3jN");
          r4 = call(this, "6K3jN");
          r3 = call(this, "6K3jN");
        } else {
          r3 = call(this, "6K3jN");
          r4 = call(this, "6K3jN");
          r5 = call(this, "6K3jN");
          r6 = call(this, "6K3jN");
        }
        if ((r6 & 128) == 0 == ((r6 & 64) == 0)) {
          r7 = r3 | r4 << 8 | r5 << 16 | r6 << 24;
          call(read(clip, "$s"), "pop");
          return r7;
        } else {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1-BeH", function f36() {
      let r2, r3, r4, r5, r6, s0, r7, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readInt32");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, "6K3jN");
        r4 = call(this, "6K3jN");
        r5 = call(this, "6K3jN");
        r6 = call(this, "6K3jN");
        if (get(this, "1xzjD")) {
          s0 = (r3 << 8 | r4) << 16 | (r5 << 8 | r6);
        } else {
          s0 = (r6 << 8 | r5) << 16 | (r4 << 8 | r3);
        }
        r7 = s0;
        call(read(clip, "$s"), "pop");
        return r7;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ")BvpN", function f37() {
      let r2, r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readInt8");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, "6K3jN");
        if (amount(r3) < 128) {
          call(read(clip, "$s"), "pop");
          return r3;
        } else {
          r4 = amount(r3) - 256;
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ",CnsN", function f38() {
      let r2, r3, r4, r5, r0, r6, t1, t2;
      call(read(clip, "$s"), "push", "haxe.io.Input::readLine");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = create(read(clip, "[vXe-"));
        try {
          for (;;) {
            turn();
            r4 = call(this, "6K3jN");
            if (r4 == 10) {
              break;
            } else {
              set(r3, ")", add(get(r3, ")"), call(read(clip, "String"), "fromCharCode", r4)));
            }
          }
          r5 = get(r3, ")");
          if (call(r5, "charCodeAt", amount(get(r5, "length")) - 1) == 13) {
            r5 = call(r5, "substr", 0, -1);
          }
        } catch (error) {
          r0 = caught(error);
          if (callValue(read(clip, "1Z;X+"), r0, get(get(read(clip, " D(1"), "7B"), ",Y]"))) {
            r6 = r0;
            write(clip, "$e", []);
            while (!(amount(get(read(clip, "$s"), "length")) < amount(r2))) {
              turn();
              t1 = call(read(clip, "$s"), "pop");
              t2 = read(clip, "$e");
              call(t2, "unshift", t1);
            }
            call(read(clip, "$s"), "push", get(read(clip, "$e"), 0));
            r5 = get(r3, ")");
            if (get(r5, "length") == 0) {
              throw r6;
            }
          } else {
            throw r0;
          }
        }
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ";mL2a", function f39(r2) {
      let r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readString");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(get(read(clip, " D(1"), "7B"), "25=0A"), "[74p", r2);
        call(this, "9w85F(", r4, 0, r2);
        r5 = call(r4, "toString");
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " ;6;3(", function f40() {
      let r2, r3, r4, s0, r5, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readUInt16");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, "6K3jN");
        r4 = call(this, "6K3jN");
        if (get(this, "1xzjD")) {
          s0 = r4 | r3 << 8;
        } else {
          s0 = r3 | r4 << 8;
        }
        r5 = s0;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "]76;3(", function f41() {
      let r2, r3, r4, r5, s0, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readUInt24");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, "6K3jN");
        r4 = call(this, "6K3jN");
        r5 = call(this, "6K3jN");
        if (get(this, "1xzjD")) {
          s0 = r5 | r4 << 8 | r3 << 16;
        } else {
          s0 = r3 | r4 << 8 | r5 << 16;
        }
        r6 = s0;
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "[56;3(", function f42() {
      let r2, r3, r4, r5, r6, s0, r7, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readUInt30");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, "6K3jN");
        r4 = call(this, "6K3jN");
        r5 = call(this, "6K3jN");
        r6 = call(this, "6K3jN");
        if (get(this, "1xzjD")) {
          s0 = r3;
        } else {
          s0 = r6;
        }
        if (amount(s0) < 64) {
          if (get(this, "1xzjD")) {
            s0 = r6 | r5 << 8 | r4 << 16 | r3 << 24;
          } else {
            s0 = r3 | r4 << 8 | r5 << 16 | r6 << 24;
          }
          r7 = s0;
          call(read(clip, "$s"), "pop");
          return r7;
        } else {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1P7b=", function f43(r2) {
      let r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::readUntil");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(read(clip, "[vXe-"));
        for (;;) {
          turn();
          r5 = call(this, "6K3jN");
          if (r5 == r2) {
            break;
          } else {
            set(r4, ")", add(get(r4, ")"), call(read(clip, "String"), "fromCharCode", r5)));
          }
        }
        r6 = get(r4, ")");
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1OoLV", function f44(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Input::setEndian");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "1xzjD", r2);
        call(read(clip, "$s"), "pop");
        return r2;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f45() {
    };
    set(read(clip, "[8X6+"), "7]AJ", r0);
    set(r0, "__name__", ["[8X6+", "7]AJ"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "__string_rec", function f46(r2, r3) {
      let r4, r5, s0, t1, r6, r7, r9, r11, t2, r0, r10, r12, r8, t3, t4, s1;
      call(read(clip, "$s"), "push", "flash.Boot::__string_rec");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (amount(get(r3, "length")) < 20) {
          r5 = typeOf(r2);
          if (r5 == "movieclip") {
            r5 = "object";
          } else {
            s0 = r5 == "function";
            if (r5 == "function") {
              t1 = get(r2, "__name__") != null;
              s0 = t1;
              if (!t1) {
                s0 = get(r2, "__ename__") != null;
              }
            }
            if (s0) {
              r5 = "object";
            }
          }
          r6 = r5;
          if (r6 == "object") {
            if (isInstance(r2, read(clip, "Array"))) {
              if (get(r2, "__enum__") == null) {
                r7 = get(r2, "length");
                r9 = "[";
                r3 = toText(r3) + "    ";
                r10 = 0;
                while (amount(r10) < amount(r7)) {
                  turn();
                  t4 = r10;
                  r10 = +amount(r10) + 1;
                  r11 = t4;
                  s0 = r9;
                  if (amount(r11) > 0) {
                    s1 = ",";
                  } else {
                    s1 = "";
                  }
                  r9 = add(s0, add(s1, call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", get(r2, r11), r3)));
                }
                r9 = toText(r9) + "]";
                call(read(clip, "$s"), "pop");
                return r9;
              } else if (get(r2, "length") != 2) {
                r7 = toText(get(r2, 0)) + "(";
                r3 = toText(r3) + "    ";
                r8 = 2;
                r9 = get(r2, "length");
                while (amount(r8) < amount(r9)) {
                  turn();
                  t3 = r8;
                  r8 = +amount(r8) + 1;
                  r10 = t3;
                  if (r10 != 2) {
                    r7 = toText(r7) + ("," + toText(call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", get(r2, r10), r3)));
                  } else {
                    r7 = add(r7, call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", get(r2, r10), r3));
                  }
                }
                r8 = toText(r7) + ")";
                call(read(clip, "$s"), "pop");
                return r8;
              } else {
                r7 = get(r2, 0);
                call(read(clip, "$s"), "pop");
                return r7;
              }
            } else {
              r7 = call(r2, "toString");
              s0 = typeOf(r7) == "string";
              if (typeOf(r7) != "string") {
                s0 = isInstance(r7, read(clip, "String"));
              }
              if (s0) {
                s0 = r7 != "[object Object]";
                if (r7 != "[object Object]") {
                  s0 = r7 != "[type Function]";
                }
              }
              if (s0) {
                call(read(clip, "$s"), "pop");
                return r7;
              } else {
                r9 = "{\n";
                if (callValue(read(clip, "typeof"), r2) == "movieclip") {
                  r9 = "MC(" + toText(get(r2, "_name")) + ") " + toText(r9);
                }
                r3 = toText(r3) + "    ";
                r11 = create(read(clip, "Array"));
                t2 = namesOf(r2);
                s0 = t2;
                while ((r0 = s0.pop()) !== null) {
                  turn();
                  call(r11, "push", r0);
                }
                r10 = r11;
                r11 = call(r10, "iterator");
                while (call(r11, "1ll a")) {
                  turn();
                  r12 = call(r11, "7Y-7");
                  s0 = r12 == "prototype";
                  if (r12 != "prototype") {
                    s0 = r12 == "__class__";
                    if (r12 != "__class__") {
                      s0 = r12 == "__super__";
                      if (r12 != "__super__") {
                        s0 = r12 == "__interfaces__";
                      }
                    }
                  }
                  if (!s0) {
                    if (get(r9, "length") != 2) {
                      r9 = toText(r9) + ",\n";
                    }
                    r9 = toText(r9) + (toText(add(r3, r12)) + " : " + toText(call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", get(r2, r12), r3)));
                  }
                }
                r3 = call(r3, "substring", 4);
                if (get(r9, "length") != 2) {
                  r9 = toText(r9) + "\n";
                }
                r9 = toText(r9) + (toText(r3) + "}");
                call(read(clip, "$s"), "pop");
                return r9;
              }
            }
          } else if (r6 == "function") {
            call(read(clip, "$s"), "pop");
            return "<function>";
          } else if (r6 == "string") {
            call(read(clip, "$s"), "pop");
            return r2;
          } else {
            r7 = callValue(read(clip, "String"), r2);
            call(read(clip, "$s"), "pop");
            return r7;
          }
        } else {
          call(read(clip, "$s"), "pop");
          return "<...>";
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "__closure", function f47(r2, r3) {
      let r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "flash.Boot::__closure");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = get(r3, r2);
        if (r5 != null) {
          r6 = function f48() {
            let r2, r3, r4, r0;
            call(read(clip, "$s"), "push", "flash.Boot::__closure@102");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = get(argumentsOf(arguments, f48), "callee");
              r4 = call(get(r3, "f"), "apply", get(r3, "o"), argumentsOf(arguments, f48));
              call(read(clip, "$s"), "pop");
              return r4;
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          };
          set(r6, "f", r5);
          set(r6, "o", r3);
          call(read(clip, "$s"), "pop");
          return r6;
        } else {
          call(read(clip, "$s"), "pop");
          return null;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "__instanceof", function f49(r2, r3) {
      let r4, r5, t1, s0, t2, t3, r6, t4, t5, r0;
      call(read(clip, "$s"), "push", "flash.Boot::__instanceof");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (r3) {
          if (isInstance(r2, r3)) {
            if (r3 != read(clip, "Array")) {
              call(read(clip, "$s"), "pop");
              return true;
            } else {
              r5 = get(r2, "__enum__") == null;
              call(read(clip, "$s"), "pop");
              return r5;
            }
          } else {
            r5 = r3;
            if (r5 == read(clip, "Int")) {
              t4 = call(read(clip, "Math"), "ceil", r2) === r2;
              s0 = t4;
              if (t4) {
                t5 = callValue(read(clip, "isFinite"), r2);
                s0 = t5;
                if (t5) {
                  s0 = r2 === true;
                  if (r2 !== true) {
                    s0 = r2 === false;
                  }
                  s0 = !s0;
                }
              }
              r6 = s0;
              call(read(clip, "$s"), "pop");
              return r6;
            } else if (r5 == read(clip, "Float")) {
              r6 = typeOf(r2) == "number";
              call(read(clip, "$s"), "pop");
              return r6;
            } else if (r5 == read(clip, "Bool")) {
              s0 = r2 === true;
              if (r2 !== true) {
                s0 = r2 === false;
              }
              r6 = s0;
              call(read(clip, "$s"), "pop");
              return r6;
            } else if (r5 == read(clip, "String")) {
              r6 = typeOf(r2) == "string";
              call(read(clip, "$s"), "pop");
              return r6;
            } else if (r5 == read(clip, "}ANwG")) {
              call(read(clip, "$s"), "pop");
              return true;
            } else {
              t1 = get(r2, "__enum__") == r3;
              s0 = t1;
              if (!t1) {
                t2 = r3 == read(clip, "0(oZA");
                s0 = t2;
                if (t2) {
                  s0 = get(r2, "__name__") != null;
                }
                if (!s0) {
                  t3 = r3 == read(clip, "[y;M");
                  s0 = t3;
                  if (t3) {
                    s0 = get(r2, "__ename__") != null;
                  }
                }
              }
              r6 = s0;
              call(read(clip, "$s"), "pop");
              return r6;
            }
          }
        } else {
          call(read(clip, "$s"), "pop");
          return false;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "9vIf=(", function f50() {
      let r2, r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "flash.Boot::getTrace");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(read(clip, "[8X6+"), "1ni"), "0]Ss)");
        r4 = get(r3, "__trace_txt");
        if (r4 == null) {
          call(r3, "createTextField", "__trace_txt", 1048500, 0, 0, get(get(read(clip, "[8X6+"), "Stage"), "width"), add(get(get(read(clip, "[8X6+"), "Stage"), "height"), 30));
          r4 = get(r3, "__trace_txt");
          r5 = call(r4, "getTextFormat");
          set(r5, "font", "_sans");
          call(r4, "setNewTextFormat", r5);
          set(r4, "selectable", false);
          set(r4, "textColor", get(get(read(clip, "[8X6+"), "7]AJ"), " p)sT"));
          set(r3, "__trace_lines", create(read(clip, "Array")));
        }
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "__set_trace_color", function f51(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "flash.Boot::__set_trace_color");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(call(get(read(clip, "[8X6+"), "7]AJ"), "9vIf=("), "textColor", r2);
        set(get(read(clip, "[8X6+"), "7]AJ"), " p)sT", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "__trace", function f52(r2, r3) {
      let r4, r5, r6, s0, s1, r7, t1, t2, r8, r0;
      call(read(clip, "$s"), "push", "flash.Boot::__trace");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = get(get(read(clip, "[8X6+"), "1ni"), "0]Ss)");
        r6 = call(get(read(clip, "[8X6+"), "7]AJ"), "9vIf=(");
        s0 = get(r3, "fileName");
        if (get(r3, "lineNumber") == null) {
          s1 = "";
        } else {
          s1 = ":" + toText(get(r3, "lineNumber"));
        }
        r7 = toText(add(s0, s1)) + ": " + toText(call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", r2, ""));
        t1 = call(r7, "split", "\n");
        t2 = get(r5, "__trace_lines");
        r8 = call(t2, "concat", t1);
        set(r6, "text", call(r8, "join", "\n"));
        while (amount(get(r6, "textHeight")) > amount(get(get(read(clip, "[8X6+"), "Stage"), "height"))) {
          turn();
          call(r8, "shift");
          set(r6, "text", call(r8, "join", "\n"));
        }
        set(r5, "__trace_lines", r8);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "__exc", function f53(r2) {
      let r3, r4, r5, r6, r7, t1, t2, t3, t4, t5, t6, r8, r0;
      call(read(clip, "$s"), "push", "flash.Boot::__exc");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = "";
        r5 = read(clip, "$s");
        r6 = 0;
        r7 = amount(get(r5, "length")) - 1;
        while (amount(r6) < amount(r7)) {
          turn();
          t6 = r6;
          r6 = +amount(r6) + 1;
          r8 = t6;
          r4 = toText(r4) + ("\nCalled from " + toText(get(r5, r8)));
        }
        r6 = call(r5, "slice", 0, amount(get(r5, "length")) - 1);
        call(r5, "splice", 0, get(r5, "length"));
        if (callValue(read(clip, "]6=8H("), ")2I7S", get(read(clip, "[8X6+"), "1ni")) != null) {
          t4 = call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", r2, "");
          t5 = get(read(clip, "[8X6+"), "1ni");
          call(t5, ")2I7S", t4, r6);
        } else {
          t1 = { "fileName": "(uncaught exception)" };
          t2 = add(call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", r2, ""), r4);
          t3 = get(read(clip, "[8X6+"), "7]AJ");
          call(t3, "__trace", t2, t1);
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "__clear_trace", function f54() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "flash.Boot::__clear_trace");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(read(clip, "[8X6+"), "1ni"), "0]Ss)");
        call(get(r3, "__trace_txt"), "removeTextField");
        set(r3, "__trace_lines", null);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "__init", function f55(r2) {
      let v2_W, r3, r4, r0;
      call(read(clip, "$s"), "push", "flash.Boot::__init");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = read(clip, "_global");
        if (!get(r4, "=w 0[")) {
          set(r4, "=w 0[", true);
          set(get(read(clip, "Array"), "prototype"), "copy", get(get(read(clip, "Array"), "prototype"), "slice"));
          set(get(read(clip, "Array"), "prototype"), "insert", function f56(r2, r3) {
            let r4, r0;
            call(read(clip, "$s"), "push", "flash.Boot::__init@223");
            r4 = get(read(clip, "$s"), "length");
            try {
              call(this, "splice", r2, 0, r3);
              call(read(clip, "$s"), "pop");
            } catch (error) {
              r0 = caught(error);
              if (r4 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          });
          set(get(read(clip, "Array"), "prototype"), "remove", function f57(r2) {
            let r3, r4, r5, r0;
            call(read(clip, "$s"), "push", "flash.Boot::__init@226");
            r3 = get(read(clip, "$s"), "length");
            try {
              r4 = 0;
              r5 = get(this, "length");
              while (amount(r4) < amount(r5)) {
                turn();
                if (get(this, r4) != r2) {
                  r4 = +amount(r4) + 1;
                } else {
                  call(this, "splice", r4, 1);
                  call(read(clip, "$s"), "pop");
                  return true;
                }
              }
              call(read(clip, "$s"), "pop");
              return false;
            } catch (error) {
              r0 = caught(error);
              if (r3 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          });
          set(get(read(clip, "Array"), "prototype"), "iterator", function f58() {
            let r2, r3, r0;
            call(read(clip, "$s"), "push", "flash.Boot::__init@238");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = { "7-,": 0, "=()": this, "1ll a": function f59() {
                let r2, r3, r0;
                call(read(clip, "$s"), "push", "flash.Boot::__init@238@242");
                r2 = get(read(clip, "$s"), "length");
                try {
                  r3 = amount(get(this, "7-,")) < amount(get(get(this, "=()"), "length"));
                  call(read(clip, "$s"), "pop");
                  return r3;
                } catch (error) {
                  r0 = caught(error);
                  if (r2 != 1) {
                    throw r0;
                  } else {
                    return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
                  }
                }
              }, "7Y-7": function f60() {
                let r2, t1, t2, r3, r0;
                call(read(clip, "$s"), "push", "flash.Boot::__init@238@245");
                r2 = get(read(clip, "$s"), "length");
                try {
                  t1 = get(this, "=()");
                  t2 = get(this, "7-,");
                  set(this, "7-,", +amount(get(this, "7-,")) + 1);
                  r3 = get(t1, t2);
                  call(read(clip, "$s"), "pop");
                  return r3;
                } catch (error) {
                  r0 = caught(error);
                  if (r2 != 1) {
                    throw r0;
                  } else {
                    return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
                  }
                }
              } };
              call(read(clip, "$s"), "pop");
              return r3;
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          });
          call(read(clip, "_global"), "ASSetPropFlags", get(read(clip, "Array"), "prototype"), null, 7);
          v2_W = get(get(read(clip, "String"), "prototype"), "charCodeAt");
          set(get(read(clip, "String"), "prototype"), "cca", v2_W);
          set(get(read(clip, "String"), "prototype"), "charCodeAt", function f61(r2) {
            let r3, r4, r0;
            call(read(clip, "$s"), "push", "flash.Boot::__init@253");
            r3 = get(read(clip, "$s"), "length");
            try {
              r4 = call(v2_W, "call", this, r2);
              if (amount(r4) > 0) {
                call(read(clip, "$s"), "pop");
                return r4;
              } else {
                call(read(clip, "$s"), "pop");
                return null;
              }
            } catch (error) {
              r0 = caught(error);
              if (r3 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          });
          if (get(read(clip, "_global"), "flash") == null) {
            set(read(clip, "_global"), "flash", {});
          }
        }
        set(get(get(r2, "[8X6+"), "1ni"), "_global", read(clip, "_global"));
        set(get(get(r2, "[8X6+"), "1ni"), "_root", read(clip, "_root"));
        set(get(get(r2, "[8X6+"), "1ni"), "0]Ss)", r2);
        set(r2, "1Z;X+", get(get(read(clip, "[8X6+"), "7]AJ"), "__instanceof"));
        set(r2, "]6=8H(", get(get(read(clip, "[8X6+"), "7]AJ"), "__closure"));
        if (get(get(read(clip, "_global"), "Stage"), "align") == "") {
          set(get(read(clip, "_global"), "Stage"), "align", "LT");
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f62() {
      let r2, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::new");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(read(clip, "[8X6+"), "[og8Q", r0);
    set(r0, "__name__", ["[8X6+", "[og8Q"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "-_uu0", function f63(r2) {
      let r3, r4, r5, s0, s2, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::convert");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (r2 != null) {
          if (get(r2, "__w") == null) {
            r4 = create(get(read(clip, "[8X6+"), "[og8Q"));
            set(r4, "__x", r2);
            set(r2, "__w", r4);
            r5 = get(r2, "nodeType");
            s0 = r4;
            if (r5 == 1) {
              s2 = get(read(clip, "9l{"), "9)DM2");
            } else if (r5 == 3) {
              s2 = get(read(clip, "9l{"), ";R{lO");
            } else {
              throw "unknow nodeType: " + toText(get(r2, "nodeType"));
            }
            set(s0, "1Te]+", s2);
            call(read(clip, "$s"), "pop");
            return r4;
          } else {
            r4 = get(r2, "__w");
            call(read(clip, "$s"), "pop");
            return r4;
          }
        } else {
          call(read(clip, "$s"), "pop");
          return null;
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "*B4i3", function f64(r2) {
      let r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::parse");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(get(read(clip, "_global"), "XML"));
        call(r4, "parseXML", r2);
        if (get(r4, "status") == 0) {
          r5 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r4);
          set(r5, "1Te]+", get(read(clip, "9l{"), "(VJkK"));
          call(read(clip, "$s"), "pop");
          return r5;
        } else {
          throw "Xml parse error #" + toText(get(r4, "status"));
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "}QZMc", function f65() {
      let r2, r3, r4, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::createDocument");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(create(get(read(clip, "_global"), "XML")), "createElement", "#document");
        r4 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r3);
        set(r4, "1Te]+", get(read(clip, "9l{"), "(VJkK"));
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "4 neB", function f66(r2) {
      let r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::createCData");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(create(get(read(clip, "_global"), "XML")), "createTextNode", r2);
        r5 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r4);
        set(r5, "1Te]+", get(read(clip, "9l{"), "6 moA"));
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "8JS]H", function f67(r2) {
      let r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::createPCData");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(create(get(read(clip, "_global"), "XML")), "createTextNode", r2);
        r5 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r4);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "7+;C;(", function f68(r2) {
      let r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::createElement");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(create(get(read(clip, "_global"), "XML")), "createElement", r2);
        r5 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r4);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+K()=(", function f69(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::createComment");
      r3 = get(read(clip, "$s"), "length");
      try {
        throw "not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "=+J*l", function f70(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::createDocType");
      r3 = get(read(clip, "$s"), "length");
      try {
        throw "not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "1UX*A", function f71(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::createProlog");
      r3 = get(read(clip, "$s"), "length");
      try {
        throw "not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "__x", null);
    set(r1, "(y1}1(", function f72(r2) {
      let r3, t1, s0, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::addChild");
      r3 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") != get(read(clip, "9l{"), "(VJkK");
        s0 = t1;
        if (t1) {
          s0 = get(this, "1Te]+") != get(read(clip, "9l{"), "9)DM2");
        }
        if (s0) {
          throw "bad nodeType";
        } else {
          call(get(this, "__x"), "appendChild", get(r2, "__x"));
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1,fxn", function f73() {
      let r2, r4, t1, s1, r0, r3;
      call(read(clip, "$s"), "push", "flash.FlashXml__::attributes");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2")) {
          r4 = create(read(clip, "Array"));
          t1 = namesOf(get(get(this, "__x"), "attributes"));
          s1 = t1;
          while ((r0 = s1.pop()) !== null) {
            turn();
            call(r4, "push", r0);
          }
          r3 = call(r4, "iterator");
          call(read(clip, "$s"), "pop");
          return r3;
        } else {
          throw "bad nodeType";
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " p[2,(", function f74() {
      let r2, t1, s0, r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::elements");
      r2 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") != get(read(clip, "9l{"), "(VJkK");
        s0 = t1;
        if (t1) {
          s0 = get(this, "1Te]+") != get(read(clip, "9l{"), "9)DM2");
        }
        if (s0) {
          throw "bad nodeType";
        } else {
          r3 = { "7-,": get(get(this, "__x"), "firstChild"), "1ll a": function f75() {
            let r2, r3, s0, r4, r0;
            call(read(clip, "$s"), "push", "flash.FlashXml__::elements@173");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = get(this, "7-,");
              for (;;) {
                turn();
                s0 = r3 != null;
                if (r3 != null) {
                  s0 = get(r3, "nodeType") != 1;
                }
                if (s0) {
                  r3 = get(r3, "nextSibling");
                } else {
                  set(this, "7-,", r3);
                  r4 = r3 != null;
                  call(read(clip, "$s"), "pop");
                  return r4;
                }
              }
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          }, "7Y-7": function f76() {
            let r2, r3, s0, r4, r0;
            call(read(clip, "$s"), "push", "flash.FlashXml__::elements@180");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = get(this, "7-,");
              for (;;) {
                turn();
                s0 = r3 != null;
                if (r3 != null) {
                  s0 = get(r3, "nodeType") != 1;
                }
                if (s0) {
                  r3 = get(r3, "nextSibling");
                } else if (r3 != null) {
                  set(this, "7-,", get(r3, "nextSibling"));
                  r4 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r3);
                  call(read(clip, "$s"), "pop");
                  return r4;
                } else {
                  set(this, "7-,", null);
                  call(read(clip, "$s"), "pop");
                  return null;
                }
              }
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          } };
          call(read(clip, "$s"), "pop");
          return r3;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ")H2q]", function f77(v3_KV) {
      let r2, t1, s0, r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::elementsNamed");
      r2 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") != get(read(clip, "9l{"), "(VJkK");
        s0 = t1;
        if (t1) {
          s0 = get(this, "1Te]+") != get(read(clip, "9l{"), "9)DM2");
        }
        if (s0) {
          throw "bad nodeType";
        } else {
          r3 = { "7-,": get(get(this, "__x"), "firstChild"), "1ll a": function f78() {
            let r2, r3, s0, t1, r4, r0;
            call(read(clip, "$s"), "push", "flash.FlashXml__::elementsNamed@199");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = get(this, "7-,");
              for (;;) {
                turn();
                s0 = r3 != null;
                if (r3 != null) {
                  t1 = get(r3, "nodeType") != 1;
                  s0 = t1;
                  if (!t1) {
                    s0 = get(r3, "nodeName") != v3_KV;
                  }
                }
                if (s0) {
                  r3 = get(r3, "nextSibling");
                } else {
                  set(this, "7-,", r3);
                  r4 = r3 != null;
                  call(read(clip, "$s"), "pop");
                  return r4;
                }
              }
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          }, "7Y-7": function f79() {
            let r2, r3, s0, t1, r4, r0;
            call(read(clip, "$s"), "push", "flash.FlashXml__::elementsNamed@206");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = get(this, "7-,");
              for (;;) {
                turn();
                s0 = r3 != null;
                if (r3 != null) {
                  t1 = get(r3, "nodeType") != 1;
                  s0 = t1;
                  if (!t1) {
                    s0 = get(r3, "nodeName") != v3_KV;
                  }
                }
                if (s0) {
                  r3 = get(r3, "nextSibling");
                } else if (r3 != null) {
                  set(this, "7-,", get(r3, "nextSibling"));
                  r4 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r3);
                  call(read(clip, "$s"), "pop");
                  return r4;
                } else {
                  set(this, "7-,", null);
                  call(read(clip, "$s"), "pop");
                  return null;
                }
              }
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          } };
          call(read(clip, "$s"), "pop");
          return r3;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " Ff_G", function f80(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::exists");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2")) {
          r4 = call(read(clip, "96nT}"), "5sgUD(", get(get(this, "__x"), "attributes"), r2);
          call(read(clip, "$s"), "pop");
          return r4;
        } else {
          throw "bad nodeType";
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "]Xdu0(", function f81() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::firstChild");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", get(get(this, "__x"), "firstChild"));
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "6ph63", function f82() {
      let r2, r3, s0, r4, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::firstElement");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(this, "__x"), "firstChild");
        for (;;) {
          turn();
          s0 = r3 != null;
          if (r3 != null) {
            s0 = get(r3, "nodeType") != 1;
          }
          if (s0) {
            r3 = get(r3, "nextSibling");
          } else {
            r4 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", r3);
            call(read(clip, "$s"), "pop");
            return r4;
          }
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "6Y3", function f83(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::get");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2")) {
          r4 = get(get(get(this, "__x"), "attributes"), r2);
          call(read(clip, "$s"), "pop");
          return r4;
        } else {
          throw "bad nodeType";
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "]Scx3(", function f84() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::getNodeName");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2")) {
          r3 = get(get(this, "__x"), "nodeName");
          call(read(clip, "$s"), "pop");
          return r3;
        } else {
          throw "bad nodeType";
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "*B+7I", function f85() {
      let r2, t1, s0, r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::getNodeValue");
      r2 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2");
        s0 = t1;
        if (!t1) {
          s0 = get(this, "1Te]+") == get(read(clip, "9l{"), "(VJkK");
        }
        if (s0) {
          throw "bad nodeType";
        } else {
          r3 = get(get(this, "__x"), "nodeValue");
          call(read(clip, "$s"), "pop");
          return r3;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "5Lia2(", function f86() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::getParent");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", get(get(this, "__x"), "parentNode"));
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "54wb,", function f87(r2, r3) {
      let r4, t1, s0, r5, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::insertChild");
      r4 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") != get(read(clip, "9l{"), "(VJkK");
        s0 = t1;
        if (t1) {
          s0 = get(this, "1Te]+") != get(read(clip, "9l{"), "9)DM2");
        }
        if (s0) {
          throw "bad nodeType";
        } else {
          r5 = get(get(this, "__x"), "childNodes");
          if (!(amount(r3) > amount(get(r5, "length")))) {
            call(get(this, "__x"), "insertBefore", get(r2, "__x"), get(r5, r3));
          }
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "iterator", function f88() {
      let r2, t1, s0, r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::iterator");
      r2 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") != get(read(clip, "9l{"), "(VJkK");
        s0 = t1;
        if (t1) {
          s0 = get(this, "1Te]+") != get(read(clip, "9l{"), "9)DM2");
        }
        if (s0) {
          throw "bad nodeType";
        } else {
          r3 = { "7-,": get(get(this, "__x"), "firstChild"), "1ll a": function f89() {
            let r2, r3, r0;
            call(read(clip, "$s"), "push", "flash.FlashXml__::iterator@157");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = get(this, "7-,") != null;
              call(read(clip, "$s"), "pop");
              return r3;
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          }, "7Y-7": function f90() {
            let r2, r3, r0;
            call(read(clip, "$s"), "push", "flash.FlashXml__::iterator@160");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = call(get(read(clip, "[8X6+"), "[og8Q"), "-_uu0", get(this, "7-,"));
              set(this, "7-,", get(get(this, "7-,"), "nextSibling"));
              call(read(clip, "$s"), "pop");
              return r3;
            } catch (error) {
              r0 = caught(error);
              if (r2 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          } };
          call(read(clip, "$s"), "pop");
          return r3;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " K;V+", null);
    set(r1, "1Te]+", null);
    set(r1, ";u,cE", null);
    set(r1, "5g]M7(", null);
    set(r1, "0ENPA", function f91(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::remove");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2")) {
          call(read(clip, "96nT}"), "7t4B (", get(get(this, "__x"), "attributes"), r2);
          call(read(clip, "$s"), "pop");
        } else {
          throw "bad nodeType";
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "}q,*W", function f92(r2) {
      let r3, t1, s0, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::removeChild");
      r3 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") != get(read(clip, "9l{"), "(VJkK");
        s0 = t1;
        if (t1) {
          s0 = get(this, "1Te]+") != get(read(clip, "9l{"), "9)DM2");
        }
        if (s0) {
          throw "bad nodeType";
        } else if (get(get(r2, "__x"), "parentNode") != get(this, "__x")) {
          call(read(clip, "$s"), "pop");
          return false;
        } else {
          call(get(r2, "__x"), "removeNode");
          call(read(clip, "$s"), "pop");
          return true;
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "7NJ", function f93(r2, r3) {
      let r4, r0, r5;
      call(read(clip, "$s"), "push", "flash.FlashXml__::set");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2")) {
          r0 = r3;
          set(get(get(this, "__x"), "attributes"), r2, r0);
          r5 = r0;
          call(read(clip, "$s"), "pop");
          return r5;
        } else {
          throw "bad nodeType";
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "=EH]o", function f94(r2) {
      let r3, r0, r4;
      call(read(clip, "$s"), "push", "flash.FlashXml__::setNodeName");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2")) {
          r0 = r2;
          set(get(this, "__x"), "nodeName", r0);
          r4 = r0;
          call(read(clip, "$s"), "pop");
          return r4;
        } else {
          throw "bad nodeType";
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " _U 1", function f95(r2) {
      let r3, t1, s0, r0, r4;
      call(read(clip, "$s"), "push", "flash.FlashXml__::setNodeValue");
      r3 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "1Te]+") == get(read(clip, "9l{"), "9)DM2");
        s0 = t1;
        if (!t1) {
          s0 = get(this, "1Te]+") == get(read(clip, "9l{"), "(VJkK");
        }
        if (s0) {
          throw "bad nodeType";
        } else {
          r0 = r2;
          set(get(this, "__x"), "nodeValue", r0);
          r4 = r0;
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "toString", function f96() {
      let r2, r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "flash.FlashXml__::toString");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1Te]+") != get(read(clip, "9l{"), "(VJkK")) {
          if (get(this, "1Te]+") != get(read(clip, "9l{"), "6 moA")) {
            r3 = call(get(this, "__x"), "toString");
            call(read(clip, "$s"), "pop");
            return r3;
          } else {
            r3 = "<![CDATA[" + toText(get(get(this, "__x"), "nodeValue")) + "]]>";
            call(read(clip, "$s"), "pop");
            return r3;
          }
        } else {
          r3 = "";
          r4 = call(this, "iterator");
          while (call(r4, "1ll a")) {
            turn();
            r5 = call(r4, "7Y-7");
            r3 = add(r3, call(r5, "toString"));
          }
          call(read(clip, "$s"), "pop");
          return r3;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f97() {
    };
    set(read(clip, "[8X6+"), "1ni", r0);
    set(r0, "__name__", ["[8X6+", "1ni"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "_global", null);
    set(r0, "_root", null);
    set(r0, "0]Ss)", null);
    set(r0, ")2I7S", null);
    set(r0, "-[Ra6", function f98(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "flash.Lib::trace");
      r3 = get(read(clip, "$s"), "length");
      try {
        trace(r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "[8N,", function f99(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "flash.Lib::eval");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = read(clip, r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "9jX3L", function f100(r2, r3) {
      let r4, s0, s1, r0;
      call(read(clip, "$s"), "push", "flash.Lib::getURL");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = r2;
        if (r3 == null) {
          s1 = "_self";
        } else {
          s1 = r3;
        }
        openUrl(s0, s1);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ";AI]A", function f101(r2, r3) {
      let r4, s0, s1, r0;
      call(read(clip, "$s"), "push", "flash.Lib::fscommand");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = "FSCommand:" + toText(r2);
        if (r3 == null) {
          s1 = "";
        } else {
          s1 = r3;
        }
        openUrl(s0, s1);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "0oxy3", function f102(r2, r3) {
      let r4, s0, r0;
      call(read(clip, "$s"), "push", "flash.Lib::print");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = r3 == "bframe";
        if (r3 != "bframe") {
          s0 = r3 == "bmax";
        }
        if (s0) {
          s0 = "print:#" + toText(r3);
        } else {
          s0 = "print:";
        }
        r3 = s0;
        openUrl(r3, r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "6{1o=(", function f103() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "flash.Lib::getTimer");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = getTime();
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "6vCsj", function f104() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "flash.Lib::getVersion");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "$version");
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "}0fUr", function f105(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "flash.Lib::registerClass");
      r4 = get(read(clip, "$s"), "length");
      try {
        call(get(get(get(read(clip, "[8X6+"), "1ni"), "_global"), "Object"), "registerClass", r2, r3);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "4x-4", function f106(r2) {
      let r3, r5, t1, s0, r0, r4;
      call(read(clip, "$s"), "push", "flash.Lib::keys");
      r3 = get(read(clip, "$s"), "length");
      try {
        r5 = create(read(clip, "Array"));
        t1 = namesOf(r2);
        s0 = t1;
        while ((r0 = s0.pop()) !== null) {
          turn();
          call(r5, "push", r0);
        }
        r4 = r5;
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "4}6gG(", function f107(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "flash.Lib::setErrorHandler");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(get(read(clip, "[8X6+"), "1ni"), ")2I7S", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f108() {
    };
    write(clip, "4rH6a", r0);
    set(r0, "__name__", ["4rH6a"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";Bkn9", function f109(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "StringTools::urlEncode");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(read(clip, "_global"), "escape", r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+M;(j", function f110(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "StringTools::urlDecode");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(read(clip, "_global"), "unescape", r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "2*3q", function f111(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "StringTools::htmlEscape");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(call(call(call(call(call(r2, "split", "&"), "join", "&amp;"), "split", "<"), "join", "&lt;"), "split", ">"), "join", "&gt;");
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "{+M,2", function f112(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "StringTools::htmlUnescape");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(call(call(call(call(call(r2, "split", "&gt;"), "join", ">"), "split", "&lt;"), "join", "<"), "split", "&amp;"), "join", "&");
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "[qvZt", function f113(r2, r3) {
      let r4, t1, s0, r5, r0;
      call(read(clip, "$s"), "push", "StringTools::startsWith");
      r4 = get(read(clip, "$s"), "length");
      try {
        t1 = !(amount(get(r2, "length")) < amount(get(r3, "length")));
        s0 = t1;
        if (t1) {
          s0 = call(r2, "substr", 0, get(r3, "length")) == r3;
        }
        r5 = s0;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ")-B9J", function f114(r2, r3) {
      let r4, r5, r6, s0, r7, r0;
      call(read(clip, "$s"), "push", "StringTools::endsWith");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = get(r3, "length");
        r6 = get(r2, "length");
        s0 = !(amount(r6) < amount(r5));
        if (!(amount(r6) < amount(r5))) {
          s0 = call(r2, "substr", amount(r6) - amount(r5), r5) == r3;
        }
        r7 = s0;
        call(read(clip, "$s"), "pop");
        return r7;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "9LZa5", function f115(r2, r3) {
      let r4, r5, s0, r6, r0;
      call(read(clip, "$s"), "push", "StringTools::isSpace");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(r2, "charCodeAt", r3);
        s0 = !(amount(r5) < 9);
        if (!(amount(r5) < 9)) {
          s0 = !(amount(r5) > 13);
        }
        if (!s0) {
          s0 = r5 == 32;
        }
        r6 = s0;
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "]oME1", function f116(r2) {
      let r3, r4, r5, s0, r6, r0;
      call(read(clip, "$s"), "push", "StringTools::ltrim");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(r2, "length");
        r5 = 0;
        for (;;) {
          turn();
          s0 = amount(r5) < amount(r4);
          if (amount(r5) < amount(r4)) {
            s0 = call(read(clip, "4rH6a"), "9LZa5", r2, r5);
          }
          if (s0) {
            r5 = +amount(r5) + 1;
          } else if (amount(r5) > 0) {
            r6 = call(r2, "substr", r5, amount(r4) - amount(r5));
            call(read(clip, "$s"), "pop");
            return r6;
          } else {
            call(read(clip, "$s"), "pop");
            return r2;
          }
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "{GzF5", function f117(r2) {
      let r3, r4, r5, s0, r6, r0;
      call(read(clip, "$s"), "push", "StringTools::rtrim");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(r2, "length");
        r5 = 0;
        for (;;) {
          turn();
          s0 = amount(r5) < amount(r4);
          if (amount(r5) < amount(r4)) {
            s0 = call(read(clip, "4rH6a"), "9LZa5", r2, amount(r4) - amount(r5) - 1);
          }
          if (s0) {
            r5 = +amount(r5) + 1;
          } else if (amount(r5) > 0) {
            r6 = call(r2, "substr", 0, amount(r4) - amount(r5));
            call(read(clip, "$s"), "pop");
            return r6;
          } else {
            call(read(clip, "$s"), "pop");
            return r2;
          }
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "=mFB", function f118(r2) {
      let r3, t1, t2, r4, r0;
      call(read(clip, "$s"), "push", "StringTools::trim");
      r3 = get(read(clip, "$s"), "length");
      try {
        t1 = call(read(clip, "4rH6a"), "{GzF5", r2);
        t2 = read(clip, "4rH6a");
        r4 = call(t2, "]oME1", t1);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "7nC=", function f119(r2, r3, r4) {
      let r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "StringTools::rpad");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = get(r2, "length");
        r7 = get(r3, "length");
        while (amount(r6) < amount(r4)) {
          turn();
          if (amount(r4) - amount(r6) < amount(r7)) {
            r2 = add(r2, call(r3, "substr", 0, amount(r4) - amount(r6)));
            r6 = r4;
          } else {
            r2 = add(r2, r3);
            r6 = add(r6, r7);
          }
        }
        call(read(clip, "$s"), "pop");
        return r2;
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, " SD5", function f120(r2, r3, r4) {
      let r5, r6, r7, r8, r9, r0;
      call(read(clip, "$s"), "push", "StringTools::lpad");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = "";
        r7 = get(r2, "length");
        if (amount(r7) < amount(r4)) {
          r8 = get(r3, "length");
          while (amount(r7) < amount(r4)) {
            turn();
            if (amount(r4) - amount(r7) < amount(r8)) {
              r6 = add(r6, call(r3, "substr", 0, amount(r4) - amount(r7)));
              r7 = r4;
            } else {
              r6 = add(r6, r3);
              r7 = add(r7, r8);
            }
          }
          r9 = add(r6, r2);
          call(read(clip, "$s"), "pop");
          return r9;
        } else {
          call(read(clip, "$s"), "pop");
          return r2;
        }
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "}wUHz", function f121(r2, r3, r4) {
      let r5, r6, r0;
      call(read(clip, "$s"), "push", "StringTools::replace");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = call(call(r2, "split", r3), "join", r4);
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "7dz{,", function f122(r2, r3) {
      let r4, r5, r6, s0, r7, r8, r9, r10, r11, r12, t1, r13, t2, t3, t4, t5, r0;
      call(read(clip, "$s"), "push", "StringTools::baseEncode");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = get(r3, "length");
        r6 = 1;
        while (amount(r5) > 1 << r6) {
          turn();
          r6 = +amount(r6) + 1;
        }
        s0 = amount(r6) > 8;
        if (!(amount(r6) > 8)) {
          s0 = r5 != 1 << r6;
        }
        if (s0) {
          throw "baseEncode: base must be a power of two.";
        } else {
          r7 = call(read(clip, "3Wt"), "9n6", (amount(add(amount(get(r2, "length")) * 8, r6)) - 1) / amount(r6));
          r8 = create(read(clip, "[vXe-"));
          r9 = 0;
          r10 = 0;
          r11 = (1 << r6) - 1;
          r12 = 0;
          for (;;) {
            turn();
            t1 = r7;
            r7 = +amount(r7) - 1;
            if (amount(t1) > 0) {
              while (amount(r10) < amount(r6)) {
                turn();
                r10 = add(r10, 8);
                r9 = r9 << 8;
                t5 = r12;
                r12 = +amount(r12) + 1;
                r13 = call(r2, "charCodeAt", t5);
                if (amount(r13) > 255) {
                  throw "baseEncode: bad chars";
                } else {
                  r9 = r9 | r13;
                }
              }
              r10 = amount(r10) - amount(r6);
              t2 = get(r8, ")");
              t3 = call(r3, "charCodeAt", r9 >> r10 & r11);
              t4 = read(clip, "String");
              set(r8, ")", add(t2, call(t4, "fromCharCode", t3)));
            } else {
              break;
            }
          }
          r13 = get(r8, ")");
          call(read(clip, "$s"), "pop");
          return r13;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "(oN7]", function f123(r2, r3) {
      let r4, r5, r6, s0, r7, r8, r9, r10, r11, r12, r13, t1, r14, t2, t3, t4, r0;
      call(read(clip, "$s"), "push", "StringTools::baseDecode");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = get(r3, "length");
        r6 = 1;
        while (amount(r5) > 1 << r6) {
          turn();
          r6 = +amount(r6) + 1;
        }
        s0 = amount(r6) > 8;
        if (!(amount(r6) > 8)) {
          s0 = r5 != 1 << r6;
        }
        if (s0) {
          throw "baseDecode: base must be a power of two.";
        } else {
          r7 = (amount(add(amount(get(r2, "length")) * 8, r6)) - 1) / amount(r6);
          r8 = create(read(clip, "Array"));
          r9 = 0;
          while (amount(r9) < 256) {
            turn();
            t4 = r9;
            r9 = +amount(r9) + 1;
            r10 = t4;
            set(r8, r10, -1);
          }
          r9 = 0;
          while (amount(r9) < amount(r5)) {
            turn();
            t3 = r9;
            r9 = +amount(r9) + 1;
            r10 = t3;
            set(r8, call(r3, "charCodeAt", r10), r10);
          }
          r9 = amount(get(r2, "length")) * amount(r6) / 8;
          r10 = create(read(clip, "[vXe-"));
          r11 = 0;
          r12 = 0;
          r13 = 0;
          for (;;) {
            turn();
            t1 = r9;
            r9 = +amount(r9) - 1;
            if (amount(t1) > 0) {
              while (amount(r12) < 8) {
                turn();
                r12 = add(r12, r6);
                r11 = r11 << r6;
                t2 = r13;
                r13 = +amount(r13) + 1;
                r14 = get(r8, call(r2, "charCodeAt", t2));
                if (r14 != -1) {
                  r11 = r11 | r14;
                } else {
                  throw "baseDecode: bad chars";
                }
              }
              r12 = amount(r12) - 8;
              set(r10, ")", add(get(r10, ")"), call(read(clip, "String"), "fromCharCode", r11 >> r12 & 255)));
            } else {
              break;
            }
          }
          r14 = get(r10, ")");
          call(read(clip, "$s"), "pop");
          return r14;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "[+5", function f124(r2, r3) {
      let r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "StringTools::hex");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = false;
        if (amount(r2) < 0) {
          r5 = true;
          r2 = 0 - amount(r2);
        }
        label1: {
          r6 = call(r2, "toString", 16);
          r6 = call(r6, "toUpperCase");
          if (r3 != null) {
            for (;;) {
              turn();
              if (amount(get(r6, "length")) < amount(r3)) {
                r6 = "0" + toText(r6);
              } else {
                break label1;
              }
            }
          }
        }
        if (r5) {
          r6 = "-" + toText(r6);
        }
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    t11 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t11, "_MovieClip", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "_MovieClip");
    t12 = namesOf(r2);
    s0 = t12;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f125() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5sgUD(", function f126(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "Reflect::hasField");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(get(this, "hasOwnProperty"), "call", r2, r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+Da3+", function f127(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "Reflect::field");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = get(r2, r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ")BnwT", function f128(r2, r3, r4) {
      let r5, r0;
      call(read(clip, "$s"), "push", "Reflect::setField");
      r5 = get(read(clip, "$s"), "length");
      try {
        set(r2, r3, r4);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "8VmMl", function f129(r2, r3, r4) {
      let r5, r6, r0;
      call(read(clip, "$s"), "push", "Reflect::callMethod");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = call(r3, "apply", r2, r4);
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "6cXX(", function f130(r2) {
      let r3, r4, r5, t1, s0, r0;
      call(read(clip, "$s"), "push", "Reflect::fields");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (r2 != null) {
          r5 = create(read(clip, "Array"));
          t1 = namesOf(r2);
          s0 = t1;
          while ((r0 = s0.pop()) !== null) {
            turn();
            call(r5, "push", r0);
          }
          r4 = r5;
          r5 = 0;
          while (amount(r5) < amount(get(r4, "length"))) {
            turn();
            if (call(get(r4, "hasOwnProperty"), "call", r2, get(r4, r5))) {
              r5 = +amount(r5) + 1;
            } else {
              call(r4, "splice", r5, 1);
            }
          }
          call(read(clip, "$s"), "pop");
          return r4;
        } else {
          r4 = create(read(clip, "Array"));
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ")otIJ", function f131(r2) {
      let r3, s0, r4, r0;
      call(read(clip, "$s"), "push", "Reflect::isFunction");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = typeOf(r2) == "function";
        if (typeOf(r2) == "function") {
          s0 = get(r2, "__name__") == null;
        }
        r4 = s0;
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "4-v40", function f132(r2, r3) {
      let r4, s0, r5, r0;
      call(read(clip, "$s"), "push", "Reflect::compare");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (r2 == r3) {
          s0 = 0;
        } else if (amount(r2) > amount(r3)) {
          s0 = 1;
        } else {
          s0 = -1;
        }
        r5 = s0;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ";VOZn", function f133(r2, r3) {
      let r4, t1, s0, t2, r5, t3, r0;
      call(read(clip, "$s"), "push", "Reflect::compareMethods");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (r2 != r3) {
          t1 = !call(read(clip, "96nT}"), ")otIJ", r2);
          s0 = t1;
          if (!t1) {
            s0 = !call(read(clip, "96nT}"), ")otIJ", r3);
          }
          if (s0) {
            call(read(clip, "$s"), "pop");
            return false;
          } else {
            t2 = get(r2, "f") == get(r3, "f");
            s0 = t2;
            if (t2) {
              t3 = get(r2, "o") == get(r3, "o");
              s0 = t3;
              if (t3) {
                s0 = get(r2, "f") != null;
              }
            }
            r5 = s0;
            call(read(clip, "$s"), "pop");
            return r5;
          }
        } else {
          call(read(clip, "$s"), "pop");
          return true;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+WZ;m", function f134(r2) {
      let r3, r4, s0, r5, r0;
      call(read(clip, "$s"), "push", "Reflect::isObject");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = typeOf(r2);
        s0 = r4 == "string";
        if (r4 != "string") {
          s0 = r4 == "object";
          if (r4 == "object") {
            s0 = !get(r2, "__enum__");
          }
          if (!s0) {
            s0 = r4 == "function";
            if (r4 == "function") {
              s0 = get(r2, "__name__") != null;
            }
          }
        }
        r5 = s0;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "7t4B (", function f135(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "Reflect::deleteField");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
          remove(r2, r3);
          call(read(clip, "$s"), "pop");
          return true;
        } else {
          call(read(clip, "$s"), "pop");
          return false;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+QD*", function f136(r2) {
      let r3, r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "Reflect::copy");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = {};
        r5 = 0;
        r6 = call(read(clip, "96nT}"), "6cXX(", r2);
        while (amount(r5) < amount(get(r6, "length"))) {
          turn();
          r7 = get(r6, r5);
          r5 = +amount(r5) + 1;
          set(r4, r7, get(r2, r7));
        }
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+okqK(", function f137(v4) {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "Reflect::makeVarArgs");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = function f138() {
          let r2, r3, r0;
          call(read(clip, "$s"), "push", "Reflect::makeVarArgs@416");
          r2 = get(read(clip, "$s"), "length");
          try {
            r3 = callValue(v4, argumentsOf(arguments, f138));
            call(read(clip, "$s"), "pop");
            return r3;
          } catch (error) {
            r0 = caught(error);
            if (r2 != 1) {
              throw r0;
            } else {
              return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
            }
          }
        };
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r1 = create(read(clip, "Object"));
    write(clip, "9K", r1);
    r2 = get(read(clip, "_global"), "9K");
    t13 = namesOf(r2);
    s0 = t13;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t14 = read(clip, "9K");
    r1 = create(read(clip, "Object"));
    set(t14, "53kZ-(", r1);
    r2 = get(get(read(clip, "_global"), "9K"), "53kZ-(");
    t15 = namesOf(r2);
    s0 = t15;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f139(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "[+U0q", []);
        set(this, "+vRV1(", 1);
        set(this, "8Q;m2", 5);
        set(this, "[+U0q", [[16711680, 65280, 255, 65535, 16776960, 16711935]]);
        if (r2 != null) {
          call(this, "3mgoZ", r2);
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(read(clip, "9K"), "53kZ-("), "0rYyA", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0rYyA"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ",_9t", function f140(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::apply");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(this, "8p-a5", r2);
        call(this, "=Yp(A(", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8Q;m2", null);
    set(r1, "=Yp(A(", function f141(r2) {
      let r3, r4, r5, r6, r7, r8, r9, t1, r10, t2, t3, r11, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::colorize");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(read(clip, "[8X6+"), "1ni"), "4x-4", r2);
        r5 = 0;
        while (amount(r5) < amount(get(r4, "length"))) {
          turn();
          r6 = get(r4, r5);
          r5 = +amount(r5) + 1;
          r7 = get(r2, r6);
          if (call(read(clip, "3Wt"), "=B", r7, get(read(clip, "[8X6+"), "MovieClip"))) {
            r8 = r7;
            if (call(r6, "substr", 0, 1) == "_") {
              r6 = call(r6, "substr", 1, get(r6, "length"));
            }
            r9 = 0;
            while (amount(r9) < 2) {
              turn();
              t1 = r9;
              r9 = +amount(r9) + 1;
              r10 = t1;
              if (call(r6, "substr", amount(r10) * 2, 3) == "col") {
                t2 = call(r6, "substr", 3 + amount(r10) * 2, 2);
                t3 = read(clip, "3Wt");
                r11 = call(t3, ",Iq1+(", t2);
                call(this, "7L{n7", r8, r11);
              }
            }
            call(this, "=Yp(A(", r8);
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+vRV1(", null);
    set(r1, "8p-a5", function f142(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::framize");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(read(clip, "[8X6+"), "1ni"), "4x-4", r2);
        r5 = 0;
        while (amount(r5) < amount(get(r4, "length"))) {
          turn();
          r6 = get(r4, r5);
          r5 = +amount(r5) + 1;
          r7 = get(r2, r6);
          if (call(read(clip, "3Wt"), "=B", r7, get(read(clip, "[8X6+"), "MovieClip"))) {
            r8 = r7;
            if (call(r6, "substr", 0, 1) == "_") {
              r6 = call(r6, "substr", 1, get(r6, "length"));
            }
            if (call(r6, "substr", 0, 1) == "p") {
              r9 = call(r6, "substr", 1, 1);
              if (r9 == "r") {
                call(r8, "gotoAndStop", add(call(read(clip, "3Wt"), "random", get(r8, "_totalframes")), 1));
              } else {
                call(this, "{Fg*U", r8, call(read(clip, "3Wt"), ",Iq1+(", r9));
              }
            }
            call(this, "8p-a5", r8);
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "[+U0q", null);
    set(r1, "+}+Nw", null);
    set(r1, "3mgoZ", function f143(r2) {
      let r3, r4, r5, r6, t1, t2, t3, r7, r8, s0, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::parseSkin");
      r3 = get(read(clip, "$s"), "length");
      try {
        label1: {
          r4 = call(r2, "split", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt"));
          set(this, "=S7A", []);
          if (get(r4, "length") == 1) {
            r5 = 0;
            r6 = get(r2, "length");
            for (;;) {
              turn();
              if (amount(r5) < amount(r6)) {
                t3 = r5;
                r5 = +amount(r5) + 1;
                r7 = t3;
                r8 = call(r2, "charCodeAt", r7);
                s0 = !(amount(r8) < 97);
                if (!(amount(r8) < 97)) {
                  s0 = !(amount(r8) > 122);
                }
                if (s0) {
                  call(get(this, "=S7A"), "push", amount(r8) - 97);
                } else {
                  s0 = !(amount(r8) < 65);
                  if (!(amount(r8) < 65)) {
                    s0 = !(amount(r8) > 90);
                  }
                  if (s0) {
                    call(get(this, "=S7A"), "push", amount(r8) - 65 + 26);
                  } else {
                    s0 = !(amount(r8) < 48);
                    if (!(amount(r8) < 48)) {
                      s0 = !(amount(r8) > 57);
                    }
                    if (s0) {
                      call(get(this, "=S7A"), "push", amount(r8) - 48 + 52);
                    } else {
                      call(get(this, "=S7A"), "push", 62);
                    }
                  }
                }
              } else {
                break label1;
              }
            }
          } else {
            r5 = 0;
            while (amount(r5) < amount(get(r4, "length"))) {
              turn();
              r6 = get(r4, r5);
              r5 = +amount(r5) + 1;
              t1 = call(read(clip, "3Wt"), ",Iq1+(", r6);
              t2 = get(this, "=S7A");
              call(t2, "push", t1);
            }
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "7L{n7", function f144(r2, r3) {
      let r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::setCol");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r3;
        if (get(this, "+}+Nw") != null) {
          r5 = get(get(this, "+}+Nw"), r3);
        }
        r6 = get(get(this, "[+U0q"), r5);
        if (r6 == null) {
          r6 = get(get(this, "[+U0q"), 0);
        }
        r3 = add(r3, add(get(this, "8Q;m2"), get(this, "+vRV1(")));
        call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", r2, get(r6, amount(get(get(this, "=S7A"), r3)) % amount(get(r6, "length"))));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "{Fg*U", function f145(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::setFrame");
      r4 = get(read(clip, "$s"), "length");
      try {
        call(r2, "gotoAndStop", amount(get(get(this, "=S7A"), add(get(this, "+vRV1("), r3))) % amount(get(r2, "_totalframes")) + 1);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "4=oVd", function f146(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Bouille::setPalette");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (r3 == null) {
          r3 = 0;
        }
        set(get(this, "[+U0q"), r3, r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "=S7A", null);
    r0 = function f147() {
      let r3, r4, r5, t1, r6, r0;
      call(read(clip, "$s"), "push", "CafeBouille::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        callSuper(f147, this);
        set(this, "7gOWd", 0);
        set(this, ",8o8,", false);
        set(this, "+vRV1(", 0);
        r4 = create(read(clip, "Array"));
        r5 = 0;
        while (amount(r5) < 18) {
          turn();
          t1 = r5;
          r5 = +amount(r5) + 1;
          r6 = t1;
          call(r4, "push", 0);
        }
        set(this, "[A}}Y", call(r4, "join", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt")));
        call(this, "3U*}=(", null);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    write(clip, "6DWrh", r0);
    set(r0, "__name__", ["6DWrh"]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), "0rYyA"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), "0rYyA"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "{W*FE(", null);
    set(r1, " 0", null);
    set(r1, "}84nD", function f148() {
      let r2, r0;
      call(read(clip, "$s"), "push", "CafeBouille::checkReady");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (!(amount(get(this, "7gOWd")) < 2)) {
          set(this, ",8o8,", true);
          call(this, "+SK-C(");
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+RNIo", null);
    set(r1, "[A}}Y", null);
    set(r1, ",8o8,", null);
    set(r1, "=nrj+", function f149() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "CafeBouille::getCh");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(get(this, "}J"), "p0"), "ch");
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ")d,]*(", function f150(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "CafeBouille::getSkinSub");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(get(this, "=S7A"), r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "5FY ;(", function f151() {
      let r2, r3, r4, r5, r6, s0, r0, t1, t2;
      call(read(clip, "$s"), "push", "CafeBouille::hideExtra");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = 0;
        r4 = call(get(read(clip, "[8X6+"), "1ni"), "4x-4", get(this, "}J"));
        while (amount(r3) < amount(get(r4, "length"))) {
          turn();
          r5 = get(r4, r3);
          r3 = +amount(r3) + 1;
          if (r5 != "p0") {
            try {
              r6 = get(get(this, "}J"), r5);
              if (call(read(clip, "3Wt"), "=B", r6, get(read(clip, "[8X6+"), "MovieClip"))) {
                s0 = r6;
                set(s0, "_visible", false);
              } else {
                throw "Class cast error";
              }
            } catch (error) {
              r0 = caught(error);
              if (callValue(read(clip, "1Z;X+"), r0, read(clip, "String"))) {
                r6 = r0;
                write(clip, "$e", []);
                while (!(amount(get(read(clip, "$s"), "length")) < amount(r2))) {
                  turn();
                  t1 = call(read(clip, "$s"), "pop");
                  t2 = read(clip, "$e");
                  call(t2, "unshift", t1);
                }
                call(read(clip, "$s"), "push", get(read(clip, "$e"), 0));
              } else {
                throw r0;
              }
            }
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "{}B5", function f152(r2) {
      let v5_K, r3, r0;
      call(read(clip, "$s"), "push", "CafeBouille::load");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "}J", r2);
        v5_K = this;
        set(this, "0OA", create(get(read(clip, "[8X6+"), "MovieClipLoader")));
        set(get(this, "0OA"), "onLoadComplete", callValue(read(clip, "]6=8H("), ")6aAs", this));
        set(get(this, "0OA"), "onLoadInit", callValue(read(clip, "]6=8H("), ")6aAs", this));
        set(get(this, "0OA"), "onLoadError", function f153(r2, r3) {
          let r4, r0;
          call(read(clip, "$s"), "push", "CafeBouille::load@57");
          r4 = get(read(clip, "$s"), "length");
          try {
            call(v5_K, "7dK]g", r3);
            call(read(clip, "$s"), "pop");
          } catch (error) {
            r0 = caught(error);
            if (r4 != 1) {
              throw r0;
            } else {
              return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
            }
          }
        });
        call(get(this, "0OA"), "loadClip", get(read(clip, "6DWrh"), "*aXx0("), get(this, "}J"));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "7gOWd", null);
    set(r1, "}J", null);
    set(r1, "0OA", null);
    set(r1, "9JtDA(", null);
    set(r1, "7dK]g", null);
    set(r1, "+SK-C(", null);
    set(r1, ")6aAs", function f154(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "CafeBouille::onLoadStep");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "7gOWd", +amount(get(this, "7gOWd")) + 1);
        call(this, "}84nD");
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "(veZ)(", null);
    set(r1, ";M42+(", function f155(r2) {
      let r3, r4, t1, t2, r5, r6, r7, t3, r8, t4, t5, r9, r10, t6, t7, r11, t8, t9, r12, t10, t11, t12, r0;
      call(read(clip, "$s"), "push", "CafeBouille::parseXML");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(read(clip, "9l{"), "*B4i3", r2);
        t1 = call(r4, "6ph63");
        t2 = get(get(read(clip, " D(1"), "30R"), " P{M");
        r5 = create(t2, t1);
        if (!call(call(get(r5, ",y}Y2"), "]BUL}", "data"), "6k9+D")) {
          r6 = call(get(r5, "4rB7"), "]BUL}", "data");
          if (!call(call(get(r6, ",y}Y2"), "]BUL}", "default_skin"), "6k9+D")) {
            set(this, "[A}}Y", call(get(call(get(r6, "4rB7"), "]BUL}", "default_skin"), "0-)"), "]BUL}", "v"));
          }
        }
        set(this, "+RNIo", create(read(clip, "Array")));
        r6 = call(call(get(call(get(r5, "4rB7"), "]BUL}", "comments"), ",y}Y2"), "]BUL}", "com"), "iterator");
        while (call(r6, "1ll a")) {
          turn();
          r7 = call(r6, "7Y-7");
          t10 = get(this, "+RNIo");
          t11 = call(get(r7, "0-)"), "]BUL}", "id");
          t12 = read(clip, "3Wt");
          set(t10, call(t12, ",Iq1+(", t11), call(get(r7, "0-)"), "]BUL}", "v"));
        }
        set(this, "(veZ)(", create(read(clip, "Array")));
        r6 = call(call(get(call(get(r5, "4rB7"), "]BUL}", "palettes"), ",y}Y2"), "]BUL}", "palette"), "iterator");
        while (call(r6, "1ll a")) {
          turn();
          r7 = call(r6, "7Y-7");
          t4 = call(get(r7, "0-)"), "]BUL}", "id");
          t5 = read(clip, "3Wt");
          r8 = call(t5, ",Iq1+(", t4);
          set(get(this, "(veZ)("), r8, { "9": create(read(clip, "Array")), "0B}10": null });
          if (call(get(r7, ";x4"), "]BUL}", "comment")) {
            set(get(get(this, "(veZ)("), r8), "0B}10", call(get(r7, "0-)"), "]BUL}", "comment"));
          }
          r9 = call(call(get(r7, ",y}Y2"), "]BUL}", "col"), "iterator");
          while (call(r9, "1ll a")) {
            turn();
            r10 = call(r9, "7Y-7");
            t6 = call(get(r10, "0-)"), "]BUL}", "id");
            t7 = read(clip, "3Wt");
            r11 = call(t7, ",Iq1+(", t6);
            t8 = "0x" + toText(call(call(get(r10, "0-)"), "]BUL}", "c"), "substr", 1));
            t9 = read(clip, "3Wt");
            r12 = call(t9, ",Iq1+(", t8);
            set(get(get(get(this, "(veZ)("), r8), "9"), r11, r12);
          }
        }
        r6 = 0;
        r7 = get(get(this, "(veZ)("), "length");
        while (amount(r6) < amount(r7)) {
          turn();
          t3 = r6;
          r6 = +amount(r6) + 1;
          r8 = t3;
          call(this, "4=oVd", get(get(get(this, "(veZ)("), r8), "9"), r8);
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8g}n7", function f156(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "CafeBouille::setDir");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(get(this, "=S7A"), get(read(clip, "6DWrh"), "72(A7"), add(r2, amount(get(this, "{W*FE(")) * (amount(get(read(clip, "6DWrh"), ")ORdT")) - 1)));
        if (get(this, "9JtDA(") != r2) {
          call(this, "3U*}=(", call(get(this, "=S7A"), "join", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt")));
          call(this, "87vE7(");
        }
        set(this, "9JtDA(", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ";Gx{r", function f157(r2) {
      let r3, t1, t2, t3, t4, r0;
      call(read(clip, "$s"), "push", "CafeBouille::setFamily");
      r3 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "=S7A");
        t2 = get(read(clip, "6DWrh"), "72(A7");
        t3 = call(read(clip, "Math"), "max", 0, amount(get(read(clip, "6DWrh"), ")ORdT")) * amount(r2) - 1);
        t4 = read(clip, "3Wt");
        set(t1, t2, call(t4, "9n6", t3));
        set(this, "{W*FE(", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "3U*}=(", function f158(r2) {
      let r3, s0, r4, r5, r6, t1, t2, r0;
      call(read(clip, "$s"), "push", "CafeBouille::setSkin");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = r2 == null;
        if (r2 != null) {
          s0 = r2 == "";
        }
        if (s0) {
          r2 = get(this, "[A}}Y");
        }
        r4 = call(r2, "split", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt"));
        set(this, "=S7A", create(read(clip, "Array")));
        r5 = 0;
        while (amount(r5) < amount(get(r4, "length"))) {
          turn();
          r6 = get(r4, r5);
          r5 = +amount(r5) + 1;
          t1 = call(read(clip, "3Wt"), ",Iq1+(", r6);
          t2 = get(this, "=S7A");
          call(t2, "push", t1);
        }
        set(this, "{W*FE(", call(read(clip, "Math"), "floor", amount(add(get(get(this, "=S7A"), get(read(clip, "6DWrh"), "72(A7")), 1)) / amount(get(read(clip, "6DWrh"), ")ORdT"))));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "]zzH6", function f159(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "CafeBouille::setSkinSub");
      r4 = get(read(clip, "$s"), "length");
      try {
        set(get(this, "=S7A"), r2, r3);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "87vE7(", function f160() {
      let r2, r0;
      call(read(clip, "$s"), "push", "CafeBouille::update");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(this, ",_9t", get(this, "}J"));
        call(this, ",_9t", get(this, "}J"));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    t16 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t16, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
    t17 = namesOf(r2);
    s0 = t17;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t18 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t18, "text", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "text");
    t19 = namesOf(r2);
    s0 = t19;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f161() {
    };
    set(read(clip, " D(1"), "]{i", r0);
    set(r0, "__name__", [" D(1", "]{i"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "-[Ra6", function f162(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "haxe.Log::trace");
      r4 = get(read(clip, "$s"), "length");
      try {
        call(get(read(clip, "[8X6+"), "7]AJ"), "__trace", r2, r3);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+tq5)", function f163() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.Log::clear");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(get(read(clip, "[8X6+"), "7]AJ"), "__clear_trace");
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "(H5 S", function f164(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.Log::setColor");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(get(read(clip, "[8X6+"), "7]AJ"), "__set_trace_color", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f165() {
      let r2, r0;
      call(read(clip, "$s"), "push", "StringBuf::new");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(this, ")", "");
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    write(clip, "[vXe-", r0);
    set(r0, "__name__", ["[vXe-"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f166(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "StringBuf::add");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, ")", add(get(this, ")"), r2));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "5b)fM", function f167(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "StringBuf::addChar");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, ")", add(get(this, ")"), call(read(clip, "String"), "fromCharCode", r2)));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "]}gvR", function f168(r2, r3, r4) {
      let r5, r0;
      call(read(clip, "$s"), "push", "StringBuf::addSub");
      r5 = get(read(clip, "$s"), "length");
      try {
        set(this, ")", add(get(this, ")"), call(r2, "substr", r3, r4)));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ")", null);
    set(r1, "toString", function f169() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "StringBuf::toString");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(this, ")");
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f170() {
    };
    write(clip, "7]AJ", r0);
    set(r0, "__name__", ["7]AJ"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "0D 6", function f171() {
      let r2, r3, r4, r0;
      call(read(clip, "$s"), "push", "Boot::main");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(get(get(read(clip, "[8X6+"), "1ni"), "0]Ss)"), "createEmptyMovieClip", "mc", 1);
        r4 = create(read(clip, "980Sb"), r3);
        set(get(get(read(clip, "[8X6+"), "1ni"), "0]Ss)"), "onEnterFrame", callValue(read(clip, "]6=8H("), "0D 6", r4));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    t20 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t20, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t21 = namesOf(r2);
    s0 = t21;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f172() {
    };
    set(read(clip, " D(1"), "4diaE", r0);
    set(r0, "__name__", [" D(1", "4diaE"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1H 6", function f173(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::make");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r2 << 16 | r3;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+]W33", function f174(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::ofInt");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
        return r2;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "}q4]6", function f175(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::toInt");
      r3 = get(read(clip, "$s"), "length");
      try {
        if ((r2 >> 30 & 1) == r2 >>> 31) {
          r4 = r2 & -1;
          call(read(clip, "$s"), "pop");
          return r4;
        } else {
          throw "Overflow " + toText(r2);
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "*](", function f176(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::add");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = add(r2, r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "0tJ", function f177(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::sub");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = amount(r2) - amount(r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ",zA", function f178(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::mul");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = amount(r2) * amount(r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "-;-", function f179(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::div");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(read(clip, "3Wt"), "9n6", amount(r2) / amount(r3));
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "6lA", function f180(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::mod");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = amount(r2) % amount(r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "{TJ", function f181(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::shl");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r2 << r3;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+UJ", function f182(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::shr");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r2 >> r3;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "04HC", function f183(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::ushr");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r2 >>> r3;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "0u(", function f184(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::and");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r2 & r3;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "(P", function f185(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::or");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r2 | r3;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "*5R", function f186(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::xor");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = r2 ^ r3;
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "7{B", function f187(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::neg");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = 0 - amount(r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "*[4V=", function f188(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::complement");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = r2 ^ -1;
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "4-v40", function f189(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "haxe.Int32::compare");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = amount(r2) - amount(r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f190(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::new");
      r4 = get(read(clip, "$s"), "length");
      try {
        set(this, "length", r2);
        set(this, ")", r3);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(read(clip, " D(1"), "7B"), "25=0A", r0);
    set(r0, "__name__", [" D(1", "7B", "25=0A"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "[74p", function f191(r2) {
      let r3, r4, r5, t1, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::alloc");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(read(clip, "Array"));
        r5 = 0;
        while (amount(r5) < amount(r2)) {
          turn();
          t1 = r5;
          r5 = +amount(r5) + 1;
          r6 = t1;
          call(r4, "push", 0);
        }
        r5 = create(get(get(read(clip, " D(1"), "7B"), "25=0A"), r2, r4);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "-ZDoX", function f192(r2) {
      let r3, r4, r5, r6, t1, r7, r8, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::ofString");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(read(clip, "Array"));
        r5 = 0;
        r6 = get(r2, "length");
        while (amount(r5) < amount(r6)) {
          turn();
          t1 = r5;
          r5 = +amount(r5) + 1;
          r7 = t1;
          r8 = call(r2, "cca", r7);
          if (amount(r8) < 127) {
            call(r4, "push", r8);
          } else if (amount(r8) < 2047) {
            call(r4, "push", 192 | r8 >> 6);
            call(r4, "push", 128 | r8 & 63);
          } else if (amount(r8) > 65535) {
            call(r4, "push", 240 | r8 >> 18);
            call(r4, "push", 128 | r8 >> 12 & 63);
            call(r4, "push", 128 | r8 >> 6 & 63);
            call(r4, "push", 128 | r8 & 63);
          } else {
            call(r4, "push", 224 | r8 >> 12);
            call(r4, "push", 128 | r8 >> 6 & 63);
            call(r4, "push", 128 | r8 & 63);
          }
        }
        r5 = create(get(get(read(clip, " D(1"), "7B"), "25=0A"), get(r4, "length"), r4);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ")0i]8(", function f193(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::ofData");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(get(get(read(clip, " D(1"), "7B"), "25=0A"), get(r2, "length"), r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ")", null);
    set(r1, ";u;)", function f194(r2, r3, r4, r5) {
      let r6, s0, t1, r7, r8, r9, t2, r10, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::blit");
      r6 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < 0;
        if (!(amount(r2) < 0)) {
          s0 = amount(r4) < 0;
          if (!(amount(r4) < 0)) {
            s0 = amount(r5) < 0;
            if (!(amount(r5) < 0)) {
              t1 = amount(add(r2, r5)) > amount(get(this, "length"));
              s0 = t1;
              if (!t1) {
                s0 = amount(add(r4, r5)) > amount(get(r3, "length"));
              }
            }
          }
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
        } else {
          r7 = get(this, ")");
          r8 = get(r3, ")");
          s0 = r7 == r8;
          if (r7 == r8) {
            s0 = amount(r2) > amount(r4);
          }
          if (s0) {
            r9 = r5;
            while (amount(r9) > 0) {
              turn();
              r9 = +amount(r9) - 1;
              set(r7, add(r9, r2), get(r8, add(r9, r4)));
            }
            call(read(clip, "$s"), "pop");
            return undefined;
          } else {
            r9 = 0;
            while (amount(r9) < amount(r5)) {
              turn();
              t2 = r9;
              r9 = +amount(r9) + 1;
              r10 = t2;
              set(r7, add(r10, r2), get(r8, add(r10, r4)));
            }
            call(read(clip, "$s"), "pop");
          }
        }
      } catch (error) {
        r0 = caught(error);
        if (r6 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "4-v40", function f195(r2) {
      let r3, r4, r5, s0, r6, r7, t1, r8, r9, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::compare");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(this, ")");
        r5 = get(r2, ")");
        if (amount(get(this, "length")) < amount(get(r2, "length"))) {
          s0 = get(this, "length");
        } else {
          s0 = get(r2, "length");
        }
        r6 = s0;
        r7 = 0;
        while (amount(r7) < amount(r6)) {
          turn();
          t1 = r7;
          r7 = +amount(r7) + 1;
          r8 = t1;
          if (get(r4, r8) != get(r5, r8)) {
            r9 = amount(get(r4, r8)) - amount(get(r5, r8));
            call(read(clip, "$s"), "pop");
            return r9;
          }
        }
        r7 = amount(get(this, "length")) - amount(get(r2, "length"));
        call(read(clip, "$s"), "pop");
        return r7;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "6Y3", function f196(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::get");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(get(this, ")"), r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8;0{_", function f197() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::getData");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(this, ")");
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "length", null);
    set(r1, ";mL2a", function f198(r2, r3) {
      let r4, s0, r5, r6, r7, r8, r9, t1, r10, t2, r11, t3, r12, t4, t5, t6, t7, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::readString");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < 0;
        if (!(amount(r2) < 0)) {
          s0 = amount(r3) < 0;
          if (!(amount(r3) < 0)) {
            s0 = amount(add(r2, r3)) > amount(get(this, "length"));
          }
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
        } else {
          r5 = "";
          r6 = get(this, ")");
          r7 = callValue(read(clip, "]6=8H("), "fromCharCode", read(clip, "String"));
          r8 = r2;
          r9 = add(r2, r3);
          while (amount(r8) < amount(r9)) {
            turn();
            t1 = r8;
            r8 = +amount(r8) + 1;
            r10 = get(r6, t1);
            if (amount(r10) < 127) {
              r5 = add(r5, callValue(r7, r10));
            } else if (amount(r10) < 224) {
              t7 = r8;
              r8 = +amount(r8) + 1;
              r5 = add(r5, callValue(r7, (r10 & 63) << 6 | get(r6, t7) & 127));
            } else if (amount(r10) < 240) {
              t5 = r8;
              r8 = +amount(r8) + 1;
              r11 = get(r6, t5);
              t6 = r8;
              r8 = +amount(r8) + 1;
              r5 = add(r5, callValue(r7, (r10 & 31) << 12 | (r11 & 127) << 6 | get(r6, t6) & 127));
            } else {
              t2 = r8;
              r8 = +amount(r8) + 1;
              r11 = get(r6, t2);
              t3 = r8;
              r8 = +amount(r8) + 1;
              r12 = get(r6, t3);
              t4 = r8;
              r8 = +amount(r8) + 1;
              r5 = add(r5, callValue(r7, (r10 & 15) << 18 | (r11 & 127) << 12 | r12 << 6 & 127 | get(r6, t4) & 127));
            }
          }
          call(read(clip, "$s"), "pop");
          return r5;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "7NJ", function f199(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::set");
      r4 = get(read(clip, "$s"), "length");
      try {
        set(get(this, ")"), r2, r3);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "0tJ", function f200(r2, r3) {
      let r4, s0, t1, t2, r5, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::sub");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < 0;
        if (!(amount(r2) < 0)) {
          s0 = amount(r3) < 0;
          if (!(amount(r3) < 0)) {
            s0 = amount(add(r2, r3)) > amount(get(this, "length"));
          }
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
        } else {
          t1 = call(get(this, ")"), "slice", r2, add(r2, r3));
          t2 = get(get(read(clip, " D(1"), "7B"), "25=0A");
          r5 = create(t2, r3, t1);
          call(read(clip, "$s"), "pop");
          return r5;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "toString", function f201() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Bytes::toString");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(this, ";mL2a", 0, get(this, "length"));
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f202() {
    };
    set(get(read(clip, " D(1"), "7B"), " t8Pz", r0);
    set(r0, "__name__", [" D(1", "7B", " t8Pz"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1xzjD", null);
    set(r1, "2C+6)", function f203() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::close");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "6zx6+", function f204() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::flush");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "0m6L)", function f205(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::prepare");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1OoLV", function f206(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::setEndian");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "1xzjD", r2);
        call(read(clip, "$s"), "pop");
        return r2;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+jMb8", function f207(r2) {
      let r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::write");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(r2, "length");
        r5 = 0;
        while (amount(r4) > 0) {
          turn();
          r6 = call(this, "}BM9H(", r2, r5, r4);
          if (r6 != 0) {
            r5 = add(r5, r6);
            r4 = amount(r4) - amount(r6);
          } else {
            throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "(YL23(");
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+42Ki", function f208(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeByte");
      r3 = get(read(clip, "$s"), "length");
      try {
        throw "Not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "}BM9H(", function f209(r2, r3, r4) {
      let r5, r6, r7, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeBytes");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = r4;
        r7 = get(r2, ")");
        s0 = amount(r3) < 0;
        if (!(amount(r3) < 0)) {
          s0 = amount(r4) < 0;
          if (!(amount(r4) < 0)) {
            s0 = amount(add(r3, r4)) > amount(get(r2, "length"));
          }
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
        } else {
          while (amount(r6) > 0) {
            turn();
            call(this, "+42Ki", get(r7, r3));
            r3 = +amount(r3) + 1;
            r6 = +amount(r6) - 1;
          }
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8Cl_]", function f210(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeDouble");
      r3 = get(read(clip, "$s"), "length");
      try {
        throw "Not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+ImfE(", function f211(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeFloat");
      r3 = get(read(clip, "$s"), "length");
      try {
        throw "Not implemented";
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "6aUe8(", function f212(r2, r3, r4) {
      let r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeFullBytes");
      r5 = get(read(clip, "$s"), "length");
      try {
        while (amount(r4) > 0) {
          turn();
          r6 = call(this, "}BM9H(", r2, r3, r4);
          r3 = add(r3, r6);
          r4 = amount(r4) - amount(r6);
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1j}cC(", function f213(r2, r3) {
      let r4, r5, r6, r7, r8, r0, t1, t2;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeInput");
      r4 = get(read(clip, "$s"), "length");
      try {
        if (r3 == null) {
          r3 = 4096;
        }
        r5 = call(get(get(read(clip, " D(1"), "7B"), "25=0A"), "[74p", r3);
        try {
          while (true) {
            turn();
            r6 = call(r2, "3[k;M", r5, 0, r3);
            if (r6 != 0) {
              r7 = 0;
              while (amount(r6) > 0) {
                turn();
                r8 = call(this, "}BM9H(", r5, r7, r6);
                if (r8 != 0) {
                  r7 = add(r7, r8);
                  r6 = amount(r6) - amount(r8);
                } else {
                  throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "(YL23(");
                }
              }
            } else {
              throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "(YL23(");
            }
          }
        } catch (error) {
          r0 = caught(error);
          if (callValue(read(clip, "1Z;X+"), r0, get(get(read(clip, " D(1"), "7B"), ",Y]"))) {
            r6 = r0;
            write(clip, "$e", []);
            while (!(amount(get(read(clip, "$s"), "length")) < amount(r4))) {
              turn();
              t1 = call(read(clip, "$s"), "pop");
              t2 = read(clip, "$e");
              call(t2, "unshift", t1);
            }
            call(read(clip, "$s"), "push", get(read(clip, "$e"), 0));
          } else {
            throw r0;
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "*oucC(", function f214(r2) {
      let r3, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeInt16");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < -32768;
        if (!(amount(r2) < -32768)) {
          s0 = !(amount(r2) < 32768);
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        } else {
          call(this, "+HKQ7(", r2 & 65535);
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " mucC(", function f215(r2) {
      let r3, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeInt24");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < -8388608;
        if (!(amount(r2) < -8388608)) {
          s0 = !(amount(r2) < 8388608);
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        } else {
          call(this, "(FKQ7(", r2 & 16777215);
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "{jucC(", function f216(r2) {
      let r3, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeInt31");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < -1073741824;
        if (!(amount(r2) < -1073741824)) {
          s0 = !(amount(r2) < 1073741824);
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        } else {
          if (get(this, "1xzjD")) {
            call(this, "+42Ki", r2 >>> 24);
            call(this, "+42Ki", r2 >> 16 & 255);
            call(this, "+42Ki", r2 >> 8 & 255);
            call(this, "+42Ki", r2 & 255);
          } else {
            call(this, "+42Ki", r2 & 255);
            call(this, "+42Ki", r2 >> 8 & 255);
            call(this, "+42Ki", r2 >> 16 & 255);
            call(this, "+42Ki", r2 >>> 24);
          }
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "]jucC(", function f217(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeInt32");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1xzjD")) {
          r4 = r2 >>> 24;
          if ((r4 >> 30 & 1) == r4 >>> 31) {
            call(this, "+42Ki", r4 & -1);
            r4 = r2 >> 16;
            if ((r4 >> 30 & 1) == r4 >>> 31) {
              call(this, "+42Ki", r4 & -1 & 255);
              r4 = r2 >> 8;
              if ((r4 >> 30 & 1) == r4 >>> 31) {
                call(this, "+42Ki", r4 & -1 & 255);
                r4 = r2 & 255;
                if ((r4 >> 30 & 1) == r4 >>> 31) {
                  call(this, "+42Ki", r4 & -1);
                } else {
                  throw "Overflow " + toText(r4);
                }
              } else {
                throw "Overflow " + toText(r4);
              }
            } else {
              throw "Overflow " + toText(r4);
            }
          } else {
            throw "Overflow " + toText(r4);
          }
        } else {
          r4 = r2 & 255;
          if ((r4 >> 30 & 1) == r4 >>> 31) {
            call(this, "+42Ki", r4 & -1);
            r4 = r2 >> 8;
            if ((r4 >> 30 & 1) == r4 >>> 31) {
              call(this, "+42Ki", r4 & -1 & 255);
              r4 = r2 >> 16;
              if ((r4 >> 30 & 1) == r4 >>> 31) {
                call(this, "+42Ki", r4 & -1 & 255);
                r4 = r2 >>> 24;
                if ((r4 >> 30 & 1) == r4 >>> 31) {
                  call(this, "+42Ki", r4 & -1);
                } else {
                  throw "Overflow " + toText(r4);
                }
              } else {
                throw "Overflow " + toText(r4);
              }
            } else {
              throw "Overflow " + toText(r4);
            }
          } else {
            throw "Overflow " + toText(r4);
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "9(uQi", function f218(r2) {
      let r3, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeInt8");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < -128;
        if (!(amount(r2) < -128)) {
          s0 = !(amount(r2) < 128);
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        } else {
          call(this, "+42Ki", r2 & 255);
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "6d7tY", function f219(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeString");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(get(read(clip, " D(1"), "7B"), "25=0A"), "-ZDoX", r2);
        call(this, "6aUe8(", r4, 0, get(r4, "length"));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+HKQ7(", function f220(r2) {
      let r3, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeUInt16");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < 0;
        if (!(amount(r2) < 0)) {
          s0 = !(amount(r2) < 65536);
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        } else {
          if (get(this, "1xzjD")) {
            call(this, "+42Ki", r2 >> 8);
            call(this, "+42Ki", r2 & 255);
          } else {
            call(this, "+42Ki", r2 & 255);
            call(this, "+42Ki", r2 >> 8);
          }
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "(FKQ7(", function f221(r2) {
      let r3, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeUInt24");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < 0;
        if (!(amount(r2) < 0)) {
          s0 = !(amount(r2) < 16777216);
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        } else {
          if (get(this, "1xzjD")) {
            call(this, "+42Ki", r2 >> 16);
            call(this, "+42Ki", r2 >> 8 & 255);
            call(this, "+42Ki", r2 & 255);
          } else {
            call(this, "+42Ki", r2 & 255);
            call(this, "+42Ki", r2 >> 8 & 255);
            call(this, "+42Ki", r2 >> 16);
          }
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, " DKQ7(", function f222(r2) {
      let r3, s0, r0;
      call(read(clip, "$s"), "push", "haxe.io.Output::writeUInt30");
      r3 = get(read(clip, "$s"), "length");
      try {
        s0 = amount(r2) < 0;
        if (!(amount(r2) < 0)) {
          s0 = !(amount(r2) < 1073741824);
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "7)Hg3(");
        } else {
          if (get(this, "1xzjD")) {
            call(this, "+42Ki", r2 >>> 24);
            call(this, "+42Ki", r2 >> 16 & 255);
            call(this, "+42Ki", r2 >> 8 & 255);
            call(this, "+42Ki", r2 & 255);
          } else {
            call(this, "+42Ki", r2 & 255);
            call(this, "+42Ki", r2 >> 8 & 255);
            call(this, "+42Ki", r2 >> 16 & 255);
            call(this, "+42Ki", r2 >>> 24);
          }
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f223() {
    };
    set(read(clip, " D(1"), "6z7-o", r0);
    set(r0, "__name__", [" D(1", "6z7-o"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "-WfKy", function f224() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "haxe.Firebug::detect");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(get(get(read(clip, "[8X6+"), "}xpMw"), "ExternalInterface"), "available")) {
          r3 = call(get(get(read(clip, "[8X6+"), "}xpMw"), "ExternalInterface"), "call", "console.error.toString") != null;
          call(read(clip, "$s"), "pop");
          return r3;
        } else {
          call(read(clip, "$s"), "pop");
          return false;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "1aI(b", function f225() {
      let r2, t1, t2, r0;
      call(read(clip, "$s"), "push", "haxe.Firebug::redirectTraces");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(get(read(clip, " D(1"), "]{i"), "-[Ra6", callValue(read(clip, "]6=8H("), "-[Ra6", get(read(clip, " D(1"), "6z7-o")));
        t1 = callValue(read(clip, "]6=8H("), "7dK]g", get(read(clip, " D(1"), "6z7-o"));
        t2 = get(read(clip, "[8X6+"), "1ni");
        call(t2, "4}6gG(", t1);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "7dK]g", function f226(r2, r3) {
      let r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "haxe.Firebug::onError");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = toText(r2) + "\n";
        r6 = 0;
        while (amount(r6) < amount(get(r3, "length"))) {
          turn();
          r7 = get(r3, r6);
          r6 = +amount(r6) + 1;
          r5 = toText(r5) + ("Called from " + toText(r7) + "\n");
        }
        call(get(read(clip, " D(1"), "6z7-o"), "-[Ra6", r5, null);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "-[Ra6", function f227(r2, r3) {
      let r4, s0, r5, r6, r0, r7, t1, t2;
      call(read(clip, "$s"), "push", "haxe.Firebug::trace");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = r3 != null;
        if (r3 != null) {
          s0 = get(r3, "customParams") != null;
        }
        if (s0) {
          s0 = get(get(r3, "customParams"), 0);
        } else {
          s0 = null;
        }
        r5 = s0;
        s0 = r5 != "warn";
        if (r5 != "warn") {
          s0 = r5 != "info";
          if (r5 != "info") {
            s0 = r5 != "debug";
            if (r5 != "debug") {
              s0 = r5 != "error";
            }
          }
        }
        if (s0) {
          if (r3 == null) {
            s0 = "error";
          } else {
            s0 = "log";
          }
          r5 = s0;
        }
        if (r3 == null) {
          s0 = "";
        } else {
          s0 = toText(get(r3, "fileName")) + ":" + toText(get(r3, "lineNumber")) + " : ";
        }
        r6 = s0;
        try {
          r6 = add(r6, call(read(clip, "3Wt"), "+_PpF", r2));
        } catch (error) {
          r0 = caught(error);
          r7 = r0;
          write(clip, "$e", []);
          while (!(amount(get(read(clip, "$s"), "length")) < amount(r4))) {
            turn();
            t1 = call(read(clip, "$s"), "pop");
            t2 = read(clip, "$e");
            call(t2, "unshift", t1);
          }
          call(read(clip, "$s"), "push", get(read(clip, "$e"), 0));
          r6 = toText(r6) + "????";
        }
        r6 = call(call(call(call(call(call(call(call(r6, "split", "\\"), "join", "\\\\"), "split", "'"), "join", "\\'"), "split", "\n"), "join", "\\n"), "split", "\r"), "join", "\\r");
        r6 = call(read(clip, "4rH6a"), ";Bkn9", r6);
        r7 = "javascript:console." + toText(r5) + "('" + toText(r6) + "');";
        call(get(read(clip, "[8X6+"), "1ni"), "9jX3L", r7);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f228(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "IntIter::new");
      r4 = get(read(clip, "$s"), "length");
      try {
        set(this, "9]A", r2);
        set(this, "2KA", r3);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f229() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "IntIter::hasNext");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = amount(get(this, "9]A")) < amount(get(this, "2KA"));
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f230() {
      let r2, t1, r3, r0;
      call(read(clip, "$s"), "push", "IntIter::next");
      r2 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "9]A");
        set(this, "9]A", +amount(get(this, "9]A")) + 1);
        r3 = t1;
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    t22 = get(read(clip, " D(1"), "7B");
    r0 = create(read(clip, "Object"));
    set(t22, "[(} C", r0);
    set(r0, "__ename__", [" D(1", "7B", "[(} C"]);
    set(r0, "__constructs__", ["(YL23(", "7)Hg3(", "9PMzh", "7Cv3k"]);
    t23 = ["(YL23(", 0];
    set(t23, "__enum__", r0);
    set(t23, "toString", read(clip, ")PVyX"));
    set(r0, "(YL23(", t23);
    set(r0, "7Cv3k", function f231(r2) {
      let t1;
      t1 = ["7Cv3k", 3, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t24 = ["9PMzh", 2];
    set(t24, "__enum__", r0);
    set(t24, "toString", read(clip, ")PVyX"));
    set(r0, "9PMzh", t24);
    t25 = ["7)Hg3(", 1];
    set(t25, "__enum__", r0);
    set(t25, "toString", read(clip, ")PVyX"));
    set(r0, "7)Hg3(", t25);
    r0 = function f232() {
    };
    write(clip, "3Wt", r0);
    set(r0, "__name__", ["3Wt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "=B", function f233(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "Std::is");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(get(read(clip, "[8X6+"), "7]AJ"), "__instanceof", r2, r3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+_PpF", function f234(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Std::string");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", r2, "");
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "9n6", function f235(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Std::int");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (amount(r2) < 0) {
          r4 = call(read(clip, "Math"), "ceil", r2);
          call(read(clip, "$s"), "pop");
          return r4;
        } else {
          r4 = call(read(clip, "Math"), "floor", r2);
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ",Iq1+(", function f236(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Std::parseInt");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(read(clip, "_global"), "parseInt", r2);
        if (call(read(clip, "Math"), "isNaN", r4)) {
          call(read(clip, "$s"), "pop");
          return null;
        } else {
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "}KlBo", function f237(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Std::parseFloat");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(read(clip, "_global"), "parseFloat", r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "random", function f238(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Std::random");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = random(r2);
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f239() {
      let r2, r0;
      call(read(clip, "$s"), "push", "List::new");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(this, "length", 0);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    write(clip, "0d2T", r0);
    set(r0, "__name__", ["0d2T"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f240(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "List::add");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = [r2];
        if (get(this, "1") == null) {
          set(this, "1", r4);
        } else {
          set(get(this, ";"), 1, r4);
        }
        set(this, ";", r4);
        set(this, "length", +amount(get(this, "length")) + 1);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+tq5)", function f241() {
      let r2, r0;
      call(read(clip, "$s"), "push", "List::clear");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(this, "1", null);
        set(this, "length", 0);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "8UMQ(", function f242(r2) {
      let r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "List::filter");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(read(clip, "0d2T"));
        r5 = get(this, "1");
        while (r5 != null) {
          turn();
          r6 = get(r5, 0);
          r5 = get(r5, 1);
          if (callValue(r2, r6)) {
            call(r4, "*](", r6);
          }
        }
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "5qt3+", function f243() {
      let r2, s0, r3, r0;
      call(read(clip, "$s"), "push", "List::first");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1") == null) {
          s0 = null;
        } else {
          s0 = get(get(this, "1"), 0);
        }
        r3 = s0;
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1", null);
    set(r1, "6k9+D", function f244() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "List::isEmpty");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(this, "1") == null;
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "iterator", function f245() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "List::iterator");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = { "1": get(this, "1"), "1ll a": function f246() {
          let r2, r3, r0;
          call(read(clip, "$s"), "push", "List::iterator@193");
          r2 = get(read(clip, "$s"), "length");
          try {
            r3 = get(this, "1") != null;
            call(read(clip, "$s"), "pop");
            return r3;
          } catch (error) {
            r0 = caught(error);
            if (r2 != 1) {
              throw r0;
            } else {
              return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
            }
          }
        }, "7Y-7": function f247() {
          let r2, r3, r0;
          call(read(clip, "$s"), "push", "List::iterator@196");
          r2 = get(read(clip, "$s"), "length");
          try {
            if (get(this, "1") != null) {
              r3 = get(get(this, "1"), 0);
              set(this, "1", get(get(this, "1"), 1));
              call(read(clip, "$s"), "pop");
              return r3;
            } else {
              call(read(clip, "$s"), "pop");
              return null;
            }
          } catch (error) {
            r0 = caught(error);
            if (r2 != 1) {
              throw r0;
            } else {
              return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
            }
          }
        } };
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ",QC3", function f248(r2) {
      let r3, r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "List::join");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(read(clip, "[vXe-"));
        r5 = true;
        r6 = get(this, "1");
        while (r6 != null) {
          turn();
          if (r5) {
            r5 = false;
          } else {
            set(r4, ")", add(get(r4, ")"), r2));
          }
          set(r4, ")", add(get(r4, ")"), get(r6, 0)));
          r6 = get(r6, 1);
        }
        r7 = get(r4, ")");
        call(read(clip, "$s"), "pop");
        return r7;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "0f 5", function f249() {
      let r2, s0, r3, r0;
      call(read(clip, "$s"), "push", "List::last");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, ";") == null) {
          s0 = null;
        } else {
          s0 = get(get(this, ";"), 0);
        }
        r3 = s0;
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "length", null);
    set(r1, "(KA", function f250(r2) {
      let r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "List::map");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = create(read(clip, "0d2T"));
        r5 = get(this, "1");
        while (r5 != null) {
          turn();
          r6 = get(r5, 0);
          r5 = get(r5, 1);
          call(r4, "*](", callValue(r2, r6));
        }
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "1AF", function f251() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "List::pop");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "1") != null) {
          r3 = get(get(this, "1"), 0);
          set(this, "1", get(get(this, "1"), 1));
          if (get(this, "1") == null) {
            set(this, ";", null);
          }
          set(this, "length", +amount(get(this, "length")) - 1);
          call(read(clip, "$s"), "pop");
          return r3;
        } else {
          call(read(clip, "$s"), "pop");
          return null;
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "push", function f252(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "List::push");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = [r2, get(this, "1")];
        set(this, "1", r4);
        if (get(this, ";") == null) {
          set(this, ";", r4);
        }
        set(this, "length", +amount(get(this, "length")) + 1);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, ";", null);
    set(r1, "0ENPA", function f253(r2) {
      let r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "List::remove");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = null;
        r5 = get(this, "1");
        while (r5 != null) {
          turn();
          if (get(r5, 0) != r2) {
            r4 = r5;
            r5 = get(r5, 1);
          } else {
            if (r4 == null) {
              set(this, "1", get(r5, 1));
            } else {
              set(r4, 1, get(r5, 1));
            }
            if (get(this, ";") == r5) {
              set(this, ";", r4);
            }
            set(this, "length", +amount(get(this, "length")) - 1);
            call(read(clip, "$s"), "pop");
            return true;
          }
        }
        call(read(clip, "$s"), "pop");
        return false;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "toString", function f254() {
      let r2, r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "List::toString");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = create(read(clip, "[vXe-"));
        r4 = true;
        r5 = get(this, "1");
        set(r3, ")", toText(get(r3, ")")) + "{");
        while (r5 != null) {
          turn();
          if (r4) {
            r4 = false;
          } else {
            set(r3, ")", toText(get(r3, ")")) + ", ");
          }
          set(r3, ")", add(get(r3, ")"), get(r5, 0)));
          r5 = get(r5, 1);
        }
        set(r3, ")", toText(get(r3, ")")) + "}");
        r6 = get(r3, ")");
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f255() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f256(r2, r3, r4) {
      let r5, t1, t2, r6, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Num::mm");
      r5 = get(read(clip, "$s"), "length");
      try {
        t1 = call(read(clip, "Math"), "max", r2, r3);
        t2 = read(clip, "Math");
        r6 = call(t2, "min", t1, r4);
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ")GiA", function f257(r2, r3) {
      let r4, s0, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Num::sMod");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = r3 == 0;
        if (r3 != 0) {
          s0 = r3 == null;
          if (r3 != null) {
            s0 = r2 == null;
          }
        }
        if (s0) {
          call(read(clip, "$s"), "pop");
          return null;
        } else {
          while (!(amount(r2) < amount(r3))) {
            turn();
            r2 = amount(r2) - amount(r3);
          }
          while (amount(r2) < 0) {
            turn();
            r2 = add(r2, r3);
          }
          call(read(clip, "$s"), "pop");
          return r2;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "0Yj1", function f258(r2, r3) {
      let r4, s0, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Num::hMod");
      r4 = get(read(clip, "$s"), "length");
      try {
        s0 = r3 == 0;
        if (r3 != 0) {
          s0 = r3 == null;
          if (r3 != null) {
            s0 = r2 == null;
          }
        }
        if (s0) {
          call(read(clip, "$s"), "pop");
          return null;
        } else {
          while (amount(r2) > amount(r3)) {
            turn();
            r2 = amount(r2) - amount(r3) * 2;
          }
          while (amount(r2) < 0 - amount(r3)) {
            turn();
            r2 = add(r2, amount(r3) * 2);
          }
          call(read(clip, "$s"), "pop");
          return r2;
        }
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "=7I", function f259(r2, r3) {
      let r4, t1, t2, t3, t4, r5, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Num::rnd");
      r4 = get(read(clip, "$s"), "length");
      try {
        t1 = call(read(clip, "Math"), "random");
        t2 = read(clip, "Math");
        t3 = amount(call(t2, "pow", t1, r3)) * amount(r2);
        t4 = read(clip, "3Wt");
        r5 = call(t4, "9n6", t3);
        call(read(clip, "$s"), "pop");
        return r5;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f260() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f261(r2, r3) {
      let r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Geom::getDist");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = amount(get(r2, "((")) - amount(get(r3, "(("));
        r6 = amount(get(r2, ")(")) - amount(get(r3, ")("));
        r7 = call(read(clip, "Math"), "sqrt", amount(r5) * amount(r5) + amount(r6) * amount(r6));
        call(read(clip, "$s"), "pop");
        return r7;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ")153L", function f262(r2, r3) {
      let r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Geom::getAng");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = amount(get(r2, "((")) - amount(get(r3, "(("));
        r6 = amount(get(r2, ")(")) - amount(get(r3, ")("));
        r7 = call(read(clip, "Math"), "atan2", r6, r5);
        call(read(clip, "$s"), "pop");
        return r7;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "=0rPi", function f263(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, s0, t1, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Geom::getParentCoord");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = null;
        r6 = 0;
        r7 = get(r2, "_x");
        r8 = get(r2, "_y");
        while (true) {
          turn();
          r5 = get(r2, "_parent");
          if (get(r5, "_rotation") != 0) {
            r9 = call(read(clip, "Math"), "sqrt", amount(r7) * amount(r7) + amount(r8) * amount(r8));
            r10 = call(read(clip, "Math"), "atan2", r8, r7);
            r10 = add(r10, amount(get(r5, "_rotation")) * 0.0174);
            r7 = amount(call(read(clip, "Math"), "cos", r10)) * amount(r9);
            r8 = amount(call(read(clip, "Math"), "sin", r10)) * amount(r9);
          }
          r7 = amount(r7) * (amount(get(r5, "_xscale")) * 0.01);
          r8 = amount(r8) * (amount(get(r5, "_yscale")) * 0.01);
          r7 = add(r7, get(r5, "_x"));
          r8 = add(r8, get(r5, "_y"));
          s0 = r5 == r3;
          if (r5 != r3) {
            s0 = r5 == get(get(read(clip, "[8X6+"), "1ni"), "_root");
          }
          if (s0) {
            r9 = { "((": r7, ")(": r8 };
            call(read(clip, "$s"), "pop");
            return r9;
          } else {
            r2 = r5;
            t1 = r6;
            r6 = +amount(r6) + 1;
            if (amount(t1) > 20) {
              call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "GET PARENT COORD ERROR", { "fileName": "Lib.hx", "lineNumber": 73, "className": "mt.bumdum.Geom", "methodName": "getParentCoord" });
              break;
            }
          }
        }
        call(read(clip, "$s"), "pop");
        return null;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f264() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f265(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::colToObj");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "4bfMH(", function f266(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::objToCol");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "2ya 0(", function f267(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::colToObj32");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "{mMU7(", function f268(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::objToCol32");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ";CYOh", function f269(r2, r3, r4, r5) {
      let r6, r7, r8, r9, r10, r11, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::setPercentColor");
      r6 = get(read(clip, "$s"), "length");
      try {
        if (r5 == null) {
          r5 = 0;
        }
        r7 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r4);
        r8 = create(get(read(clip, "[8X6+"), "Color"), r2);
        r9 = amount(r3) / 100;
        r10 = { "_": null };
        r11 = call(read(clip, "3Wt"), "9n6", 100 - amount(r3));
        set(r10, "ra", r11);
        set(r10, "ga", r11);
        set(r10, "ba", r11);
        set(r10, "aa", 100);
        set(r10, "rb", call(read(clip, "3Wt"), "9n6", add(amount(r9) * amount(get(r7, "=")), r5)));
        set(r10, "gb", call(read(clip, "3Wt"), "9n6", add(amount(r9) * amount(get(r7, "0")), r5)));
        set(r10, "bb", call(read(clip, "3Wt"), "9n6", add(amount(r9) * amount(get(r7, ")")), r5)));
        set(r10, "ab", 0);
        call(r8, "setTransform", r10);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r6 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "(H5 S", function f270(r2, r3, r4) {
      let r5, r6, r7, r8, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::setColor");
      r5 = get(read(clip, "$s"), "length");
      try {
        if (r4 == null) {
          r4 = -255;
        }
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
        r7 = create(get(read(clip, "[8X6+"), "Color"), r2);
        r8 = { "_": null };
        set(r8, "ra", 100);
        set(r8, "ga", 100);
        set(r8, "ba", 100);
        set(r8, "aa", 100);
        set(r8, "rb", call(read(clip, "3Wt"), "9n6", add(get(r6, "="), r4)));
        set(r8, "gb", call(read(clip, "3Wt"), "9n6", add(get(r6, "0"), r4)));
        set(r8, "bb", call(read(clip, "3Wt"), "9n6", add(get(r6, ")"), r4)));
        set(r8, "ab", 0);
        call(r7, "setTransform", r8);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+Dqv=(", function f271(r2, r3, r4) {
      let r5, r6, r7, r8, r9, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::mergeCol");
      r5 = get(read(clip, "$s"), "length");
      try {
        if (r4 == null) {
          r4 = 0.5;
        }
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
        r7 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
        r8 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r6, "=")) * amount(r4) + amount(get(r7, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r6, "0")) * amount(r4) + amount(get(r7, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r6, ")")) * amount(r4) + amount(get(r7, ")")) * (1 - amount(r4))) };
        r9 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r8);
        call(read(clip, "$s"), "pop");
        return r9;
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "}*Hki", function f272(r2, r3, r4) {
      let r5, r6, r7, r8, r9, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::mergeCol32");
      r5 = get(read(clip, "$s"), "length");
      try {
        if (r4 == null) {
          r4 = 0.5;
        }
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
        r7 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
        r8 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r6, "=")) * amount(r4) + amount(get(r7, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r6, "0")) * amount(r4) + amount(get(r7, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r6, ")")) * amount(r4) + amount(get(r7, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r6, "(")) * amount(r4) + amount(get(r7, "(")) * (1 - amount(r4))) };
        r9 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r8);
        call(read(clip, "$s"), "pop");
        return r9;
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "82z7S", function f273(r2) {
      let r3, r4, r5, r6, r7, t1, r8, r9, r10, t2, t3, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::getRainbow");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (r2 == null) {
          r2 = call(read(clip, "Math"), "random");
        }
        r4 = 3;
        r5 = [0, 0, 0];
        r6 = 1 / amount(r4) * 2;
        r7 = 0;
        while (amount(r7) < amount(r4)) {
          turn();
          t1 = r7;
          r7 = +amount(r7) + 1;
          r8 = t1;
          r9 = add(r6, amount(r8) * 2 * amount(r6));
          r10 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r9) - amount(r2), 0.5);
          t2 = 1.5 - amount(call(read(clip, "Math"), "abs", r10)) * 3;
          t3 = read(clip, "Math");
          set(r5, r8, call(t3, "min", t2, 1));
        }
        r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, 0)) * 255), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, 1)) * 255), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, 2)) * 255) };
        call(read(clip, "$s"), "pop");
        return r7;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, ",JBe0", function f274(r2, r3) {
      let r4, r5, t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, r6, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Col::shuffle");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
        t1 = add(get(r5, "="), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
        t2 = get(get(read(clip, "9K"), "53kZ-("), "73m");
        t3 = call(t2, "2K", 0, t1, 255);
        t4 = read(clip, "3Wt");
        set(r5, "=", call(t4, "9n6", t3));
        t5 = add(get(r5, "0"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
        t6 = get(get(read(clip, "9K"), "53kZ-("), "73m");
        t7 = call(t6, "2K", 0, t5, 255);
        t8 = read(clip, "3Wt");
        set(r5, "0", call(t8, "9n6", t7));
        t9 = add(get(r5, ")"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
        t10 = get(get(read(clip, "9K"), "53kZ-("), "73m");
        t11 = call(t10, "2K", 0, t9, 255);
        t12 = read(clip, "3Wt");
        set(r5, ")", call(t12, "9n6", t11));
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r5);
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r4 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f275() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f276(r2, r3, r4) {
      let r5, r6, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Str::searchAndReplace");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = call(call(r2, "split", r3), "join", r4);
        call(read(clip, "$s"), "pop");
        return r6;
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f277() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f278(r2, r3, r4, r5, r6) {
      let r7, r8, r9, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Filt::glow");
      r7 = get(read(clip, "$s"), "length");
      try {
        if (r3 == null) {
          r3 = 2;
        }
        if (r4 == null) {
          r4 = 10;
        }
        if (r5 == null) {
          r5 = 0;
        }
        if (r6 == null) {
          r6 = false;
        }
        r8 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "GlowFilter"));
        set(r8, "blurX", r3);
        set(r8, "blurY", r3);
        set(r8, "strength", r4);
        set(r8, "color", r5);
        set(r8, "inner", r6);
        r9 = get(r2, "filters");
        call(r9, "push", r8);
        set(r2, "filters", r9);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r7 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "-A=)", function f279(r2, r3, r4) {
      let r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Filt::blur");
      r5 = get(read(clip, "$s"), "length");
      try {
        if (r3 == null) {
          r3 = 0;
        }
        if (r4 == null) {
          r4 = 0;
        }
        r6 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "BlurFilter"));
        set(r6, "blurX", r3);
        set(r6, "blurY", r4);
        r7 = get(r2, "filters");
        call(r7, "push", r6);
        set(r2, "filters", r7);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "=4H0", function f280(r2, r3, r4, r5, r6) {
      let r7, r8, r9, r10, r11, t1, r12, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Filt::grey");
      r7 = get(read(clip, "$s"), "length");
      try {
        if (r3 == null) {
          r3 = 1;
        }
        if (r4 == null) {
          r4 = 0;
        }
        if (r5 == null) {
          r5 = { "=": 0, "0": 0, ")": 0 };
        }
        r8 = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
        if (r6 == null) {
          r9 = 0.25;
          r10 = 0.15;
          r11 = 0.6;
          r6 = [r9, r10, r11, 0, add(get(r5, "="), r4), r9, r10, r11, 0, add(get(r5, "0"), r4), r9, r10, r11, 0, add(get(r5, ")"), r4), 0, 0, 0, 1, 0];
        }
        r9 = [];
        r10 = 0;
        r11 = get(r8, "length");
        while (amount(r10) < amount(r11)) {
          turn();
          t1 = r10;
          r10 = +amount(r10) + 1;
          r12 = t1;
          set(r9, r12, amount(get(r8, r12)) * (1 - amount(r3)) + amount(get(r6, r12)) * amount(r3));
        }
        r10 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
        set(r10, "matrix", r9);
        r11 = get(r2, "filters");
        call(r11, "push", r10);
        set(r2, "filters", r11);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r7 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f281(r2, r3, r4, r5) {
      let r6, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Tween::new");
      r6 = get(read(clip, "$s"), "length");
      try {
        set(this, "+Y", r2);
        set(this, ",Y", r3);
        set(this, "*5", r4);
        set(this, "+5", r5);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r6 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(read(clip, "9K"), "53kZ-("), "*]Z2M", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "*]Z2M"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*5", null);
    set(r1, "+5", null);
    set(r1, "*QP3L", function f282(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "mt.bumdum.Tween::getPos");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = { "((": amount(get(this, "+Y")) * (1 - amount(r2)) + amount(get(this, "*5")) * amount(r2), ")(": amount(get(this, ",Y")) * (1 - amount(r2)) + amount(get(this, "+5")) * amount(r2) };
        call(read(clip, "$s"), "pop");
        return r4;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    r0 = function f283() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Eof::new");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(read(clip, " D(1"), "7B"), ",Y]", r0);
    set(r0, "__name__", [" D(1", "7B", ",Y]"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "toString", function f284() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.Eof::toString");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(read(clip, "$s"), "pop");
        return "Eof";
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f285() {
    };
    set(read(clip, " D(1"), "]1[YY", r0);
    set(r0, "__name__", [" D(1", "]1[YY"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5hus0", null);
    set(r0, "}Ls+{", function f286() {
      let r2, r3, r4, r5, r6, r0;
      call(read(clip, "$s"), "push", "haxe.Resource::listNames");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = create(read(clip, "Array"));
        r4 = 0;
        r5 = get(get(read(clip, " D(1"), "]1[YY"), "5hus0");
        while (amount(r4) < amount(get(r5, "length"))) {
          turn();
          r6 = get(r5, r4);
          r4 = +amount(r4) + 1;
          call(r3, "push", get(r6, ",D 7"));
        }
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+xF]K", function f287(r2) {
      let r3, r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "haxe.Resource::getString");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = 0;
        r5 = get(get(read(clip, " D(1"), "]1[YY"), "5hus0");
        while (amount(r4) < amount(get(r5, "length"))) {
          turn();
          r6 = get(r5, r4);
          r4 = +amount(r4) + 1;
          if (get(r6, ",D 7") == r2) {
            r7 = get(get(r6, ",_(+"), 0);
            call(read(clip, "$s"), "pop");
            return r7;
          }
        }
        call(read(clip, "$s"), "pop");
        return null;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r0, "+bF)L(", function f288(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, r11, r0;
      call(read(clip, "$s"), "push", "haxe.Resource::getBytes");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = 0;
        r5 = get(get(read(clip, " D(1"), "]1[YY"), "5hus0");
        while (amount(r4) < amount(get(r5, "length"))) {
          turn();
          r6 = get(r5, r4);
          r4 = +amount(r4) + 1;
          if (get(r6, ",D 7") == r2) {
            r7 = create(get(get(read(clip, " D(1"), "7B"), "7gvE0"));
            r8 = true;
            r9 = 0;
            r10 = get(r6, ",_(+");
            while (amount(r9) < amount(get(r10, "length"))) {
              turn();
              r11 = get(r10, r9);
              r9 = +amount(r9) + 1;
              if (r8) {
                r8 = false;
              } else {
                call(r7, "+42Ki", 0);
              }
              call(r7, "6d7tY", r11);
            }
            r9 = call(r7, "+bF)L(");
            call(read(clip, "$s"), "pop");
            return r9;
          }
        }
        call(read(clip, "$s"), "pop");
        return null;
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    r0 = function f289() {
      let r2, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesOutput::new");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(this, ")", create(get(get(read(clip, " D(1"), "7B"), "987h4")));
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    set(get(read(clip, " D(1"), "7B"), "7gvE0", r0);
    set(r0, "__name__", [" D(1", "7B", "7gvE0"]);
    set(r0, "__super__", get(get(read(clip, " D(1"), "7B"), " t8Pz"));
    extend(r0, get(get(read(clip, " D(1"), "7B"), " t8Pz"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ")", null);
    set(r1, "+bF)L(", function f290() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesOutput::getBytes");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = call(get(this, ")"), "+bF)L(");
        call(read(clip, "$s"), "pop");
        return r3;
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+42Ki", function f291(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesOutput::writeByte");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(get(get(this, ")"), ")"), "push", r2);
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "}BM9H(", function f292(r2, r3, r4) {
      let r5, r6, s0, r7, r8, r9, r10, t1, r11, r0;
      call(read(clip, "$s"), "push", "haxe.io.BytesOutput::writeBytes");
      r5 = get(read(clip, "$s"), "length");
      try {
        r6 = get(this, ")");
        s0 = amount(r3) < 0;
        if (!(amount(r3) < 0)) {
          s0 = amount(r4) < 0;
          if (!(amount(r4) < 0)) {
            s0 = amount(add(r3, r4)) > amount(get(r2, "length"));
          }
        }
        if (s0) {
          throw get(get(get(read(clip, " D(1"), "7B"), "[(} C"), "9PMzh");
        } else {
          r7 = get(r6, ")");
          r8 = get(r2, ")");
          r9 = r3;
          r10 = add(r3, r4);
          while (amount(r9) < amount(r10)) {
            turn();
            t1 = r9;
            r9 = +amount(r9) + 1;
            r11 = t1;
            call(get(r6, ")"), "push", get(r8, r11));
          }
          call(read(clip, "$s"), "pop");
          return r4;
        }
      } catch (error) {
        r0 = caught(error);
        if (r5 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    t26 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t26, "}xpMw", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "external");
    t27 = namesOf(r2);
    s0 = t27;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f293(r2) {
      let r3, r4, r5, t1, t2, r6, t3, t4, r7, r0;
      call(read(clip, "$s"), "push", "Manager::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(get(read(clip, " D(1"), "]{i"), "(H5 S", 16777215);
        if (call(get(read(clip, " D(1"), "6z7-o"), "-WfKy")) {
          call(get(read(clip, " D(1"), "6z7-o"), "1aI(b");
        } else {
          set(get(read(clip, " D(1"), "]{i"), "-[Ra6", function f294(r2, r3) {
            let r4, r0;
            call(read(clip, "$s"), "push", "Manager::new@33");
            r4 = get(read(clip, "$s"), "length");
            try {
              call(read(clip, "$s"), "pop");
            } catch (error) {
              r0 = caught(error);
              if (r4 != 1) {
                throw r0;
              } else {
                return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
              }
            }
          });
        }
        set(this, "-iB=", r2);
        set(this, "(i=C", 0);
        set(this, "41mzA", null);
        set(this, ");-", call(read(clip, "3Wt"), ",Iq1+(", get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "dir")));
        set(this, ",8o8,", false);
        if (get(this, ");-") == null) {
          set(this, ");-", get(read(clip, "6DWrh"), "*CCyK"));
        }
        r4 = get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "avatarurl");
        if (r4 != null) {
          set(read(clip, "6DWrh"), "*aXx0(", r4);
        }
        r5 = call(read(clip, "3Wt"), ",Iq1+(", get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "delay"));
        if (r5 != null) {
          set(this, ",Hwi)", amount(r5) * amount(get(read(clip, "980Sb"), ")OOUB")));
        } else {
          set(this, ",Hwi)", 0);
        }
        t1 = get(this, "(i=C");
        set(this, "(i=C", +amount(get(this, "(i=C")) + 1);
        set(this, "=i=k1", call(get(this, "-iB="), "attachMovie", "mc_bg", "mc_bg_" + toText(get(this, "(i=C")), t1));
        set(get(this, "=i=k1"), "_x", -80);
        set(get(this, "=i=k1"), "_y", -40);
        set(get(this, "=i=k1"), "onRelease", callValue(read(clip, "]6=8H("), "}0J7f", this));
        t2 = get(this, "(i=C");
        set(this, "(i=C", +amount(get(this, "(i=C")) + 1);
        set(this, ")mt1Y", call(get(this, "-iB="), "attachMovie", "mc_wait", "mc_wait_" + toText(get(this, "(i=C")), t2));
        set(get(this, ")mt1Y"), "_x", 10);
        set(get(this, ")mt1Y"), "_y", 10);
        r6 = create(get(read(clip, "[8X6+"), "ContextMenu"));
        call(r6, "hideBuiltInItems");
        set(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "menu", r6);
        t3 = get(this, "(i=C");
        set(this, "(i=C", +amount(get(this, "(i=C")) + 1);
        set(this, "=z;p{", call(get(this, "-iB="), "createEmptyMovieClip", "mc_bouille_" + toText(get(this, "(i=C")), t3));
        set(get(this, "=z;p{"), "_x", get(read(clip, "980Sb"), "1_VU"));
        set(get(this, "=z;p{"), "_y", get(read(clip, "980Sb"), "2_VU"));
        set(this, "}[3", get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "gfx"));
        if (get(this, "}[3") == "") {
          t4 = get(this, "(i=C");
          set(this, "(i=C", +amount(get(this, "(i=C")) + 1);
          r7 = call(get(this, "-iB="), "attachMovie", "mc_unknown", "mc_unknown_" + toText(get(this, "(i=C")), t4);
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    };
    write(clip, "980Sb", r0);
    set(r0, "__name__", ["980Sb"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "41mzA", null);
    set(r1, "=c(oJ", null);
    set(r1, ",0", null);
    set(r1, ",Hwi)", null);
    set(r1, ");-", null);
    set(r1, ",8o8,", null);
    set(r1, "}[3", null);
    set(r1, "0D 6", function f295() {
      let r2, t1, t2, t3, t4, t5, t6, r0;
      call(read(clip, "$s"), "push", "Manager::main");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(this, "=c(oJ") == null) {
          set(this, ",Hwi)", +amount(get(this, ",Hwi)")) - 1);
          if (!(amount(get(this, ",Hwi)")) > 0)) {
            set(this, "=c(oJ", create(read(clip, "6DWrh")));
            set(get(this, "=c(oJ"), "+SK-C(", callValue(read(clip, "]6=8H("), "+SK-C(", this));
            set(get(this, "=c(oJ"), "7dK]g", callValue(read(clip, "]6=8H("), "7dK]g", this));
            t1 = call(get(read(clip, " D(1"), "]1[YY"), "+xF]K", "xml_bdata");
            t2 = get(this, "=c(oJ");
            call(t2, ";M42+(", t1);
            call(get(this, "=c(oJ"), "3U*}=(", get(this, "}[3"));
            call(get(this, "=c(oJ"), "{}B5", get(this, "=z;p{"));
          }
        }
        if (get(this, "41mzA") != null) {
          t3 = get(get(this, "=c(oJ"), "}J");
          t4 = get(read(clip, "980Sb"), "2_VU");
          t5 = amount(call(read(clip, "Math"), "sin", amount(get(this, "41mzA")) * amount(get(read(clip, "Math"), "PI")))) * 6;
          t6 = read(clip, "Math");
          set(t3, "_y", amount(t4) - amount(call(t6, "abs", t5)));
          set(this, "41mzA", add(get(this, "41mzA"), 0.13));
          if (!(amount(get(this, "41mzA")) < 1)) {
            set(get(get(this, "=c(oJ"), "}J"), "_y", get(read(clip, "980Sb"), "2_VU"));
            set(this, "41mzA", null);
          }
        }
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "=i=k1", null);
    set(r1, "=z;p{", null);
    set(r1, ")mt1Y", null);
    set(r1, "9JtDA(", null);
    set(r1, "}0J7f", function f296() {
      let r2, t1, s0, r0;
      call(read(clip, "$s"), "push", "Manager::onClick");
      r2 = get(read(clip, "$s"), "length");
      try {
        t1 = get(this, "41mzA") != null;
        s0 = t1;
        if (!t1) {
          s0 = get(this, "=c(oJ") == null;
        }
        if (s0) {
          call(read(clip, "$s"), "pop");
          return undefined;
        } else {
          if (call(get(read(clip, "[8X6+"), "Key"), "isDown", get(get(read(clip, "[8X6+"), "Key"), "SHIFT"))) {
            set(this, "41mzA", 0);
          } else {
            set(this, "9JtDA(", get(this, ");-"));
            set(this, ");-", +amount(get(this, ");-")) + 1);
            if (amount(get(this, ");-")) > 3) {
              set(this, ");-", 0);
            }
            call(get(this, "=c(oJ"), "8g}n7", get(this, ");-"));
          }
          call(read(clip, "$s"), "pop");
        }
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "7dK]g", function f297(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "Manager::onError");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", r2, { "fileName": "Manager.hx", "lineNumber": 97, "className": "Manager", "methodName": "onError" });
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r3 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "+SK-C(", function f298() {
      let r2, r0;
      call(read(clip, "$s"), "push", "Manager::onLoad");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(get(this, "=c(oJ"), "5FY ;(");
        set(get(get(this, "=c(oJ"), "}J"), "_visible", false);
        set(this, ",8o8,", true);
        call(get(this, "=c(oJ"), "8g}n7", get(this, ");-"));
        set(get(get(this, "=c(oJ"), "}J"), "_visible", true);
        call(get(this, ")mt1Y"), "removeMovieClip");
        call(read(clip, "$s"), "pop");
      } catch (error) {
        r0 = caught(error);
        if (r2 != 1) {
          throw r0;
        } else {
          return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
        }
      }
    });
    set(r1, "-iB=", null);
    set(r1, "(i=C", null);
    r0 = function f299() {
    };
    write(clip, ";T2LY", r0);
    set(r0, "__name__", [";T2LY"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    try {
      write(clip, "9l{", get(read(clip, "[8X6+"), "[og8Q"));
      set(get(get(read(clip, "[8X6+"), "1ni"), "0]Ss)"), "Xml", read(clip, "9l{"));
      set(read(clip, "9l{"), "__name__", ["Xml"]);
      set(read(clip, "9l{"), "9)DM2", "element");
      set(read(clip, "9l{"), ";R{lO", "pcdata");
      set(read(clip, "9l{"), "6 moA", "cdata");
      set(read(clip, "9l{"), "=,O{8", "comment");
      set(read(clip, "9l{"), "+L-zc", "doctype");
      set(read(clip, "9l{"), "(HvHW", "prolog");
      set(read(clip, "9l{"), "(VJkK", "document");
      set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "[8X6+"), "ContextMenu", get(read(clip, "_global"), "ContextMenu"));
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      set(read(clip, "[8X6+"), "Key", get(read(clip, "_global"), "Key"));
      call(get(read(clip, "[8X6+"), "Key"), "addListener", get(read(clip, "[8X6+"), "Key"));
      set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
      set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      r3 = read(clip, "_global");
      set(r3, "Int", { "__name__": ["Int"] });
      set(r3, "Bool", { "__ename__": ["Bool"] });
      set(r3, "}ANwG", { "__name__": ["}ANwG"] });
      set(r3, "0(oZA", { "__name__": ["0(oZA"] });
      set(r3, "[y;M", {});
      set(r3, "06;a", { "__ename__": ["06;a"] });
      set(r3, "Float", get(read(clip, "_global"), "Number"));
      set(get(r3, "Float"), "__name__", ["Float"]);
      set(get(read(clip, "Array"), "prototype"), "__class__", read(clip, "Array"));
      set(read(clip, "Array"), "__name__", ["Array"]);
      set(get(read(clip, "String"), "prototype"), "__class__", read(clip, "String"));
      set(read(clip, "String"), "__name__", ["String"]);
      call(r3, "ASSetPropFlags", get(read(clip, "Array"), "prototype"), null, 7);
      set(read(clip, "Math"), "NaN", get(read(clip, "Number"), "NaN"));
      set(read(clip, "Math"), "NEGATIVE_INFINITY", get(read(clip, "Number"), "NEGATIVE_INFINITY"));
      set(read(clip, "Math"), "POSITIVE_INFINITY", get(read(clip, "Number"), "POSITIVE_INFINITY"));
      set(read(clip, "Math"), "isFinite", function f300(r2) {
        let r3, r4, r0;
        call(read(clip, "$s"), "push", "@Main::onLoad");
        r3 = get(read(clip, "$s"), "length");
        try {
          r4 = call(read(clip, "_global"), "isFinite", r2);
          call(read(clip, "$s"), "pop");
          return r4;
        } catch (error) {
          r0 = caught(error);
          if (r3 != 1) {
            throw r0;
          } else {
            return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
          }
        }
      });
      set(read(clip, "Math"), "isNaN", function f301(r2) {
        let r3, r4, r0;
        call(read(clip, "$s"), "push", "@Main::onLoad");
        r3 = get(read(clip, "$s"), "length");
        try {
          r4 = call(read(clip, "_global"), "isNaN", r2);
          call(read(clip, "$s"), "pop");
          return r4;
        } catch (error) {
          r0 = caught(error);
          if (r3 != 1) {
            throw r0;
          } else {
            return call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
          }
        }
      });
      set(read(clip, "Math"), "__name__", ["Math"]);
      set(read(clip, "[8X6+"), "MovieClipLoader", get(read(clip, "_global"), "MovieClipLoader"));
      set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(get(read(clip, " D(1"), "]1[YY"), "5hus0", [{ ",D 7": "xml_bdata", ",_(+": ["<bdata>\r\n\t<comments>\r\n\t\t<com id=\"0\" v=\"famille\"/>\r\n\t\t<com id=\"1\" v=\"\"/>\r\n\t\t<com id=\"2\" v=\"tshirt\"/>\r\n\t\t<com id=\"3\" v=\"pantalon\"/>\r\n\t\t<com id=\"4\" v=\"coiffures\"/>\r\n\t\t<com id=\"5\" v=\"couleur peau\"/>\r\n\t\t<com id=\"6\" v=\"couleur t-shirt H\"/>\r\n\t\t<com id=\"7\" v=\"couleur pantalon H\"/>\r\n\t\t<com id=\"8\" v=\"couleur cheveux H\"/>\r\n\t\t<com id=\"9\" v=\"couleur costard\"/>\r\n\t\t<com id=\"10\" v=\"couleur blouson\"/>\r\n\t\t<com id=\"11\" v=\"couleur t-shirt F\"/>\r\n\t\t<com id=\"12\" v=\"couleur pantalon F\"/>\r\n\t\t<com id=\"13\" v=\"couleur cheveux F\"/>\r\n\t\t<com id=\"14\" v=\"couleur accessoire F\"/>\r\n\t\t<com id=\"15\" v=\"couleur fringue motif\"/>\r\n\t</comments>\r\n\r\n\t<data>\r\n\t\t<default_skin v=\"0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0\"/>\r\n\t</data>\r\n\r\n\r\n\t<palettes>\r\n\r\n\t\t<palette id=\"0\" comment=\"peau\">\r\n\t\t\t<col id=\"0\" c=\"#f9b37f\"/>\r\n\t\t\t<col id=\"1\" c=\"#f5c9ab\"/>\r\n\t\t\t<col id=\"2\" c=\"#f49c93\"/>\r\n\t\t\t<col id=\"3\" c=\"#e29969\"/>\r\n\t\t\t<col id=\"4\" c=\"#ffe6d5\"/>\r\n\t\t\t<col id=\"5\" c=\"#fac87c\"/>\r\n\t\t\t<col id=\"6\" c=\"#ad6128\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"1\" comment=\"homme: tshirt\">\r\n\t\t\t<col id=\"0\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"1\" c=\"#beeff3\"/>\r\n\t\t\t<col id=\"2\" c=\"#a8f0c5\"/>\r\n\t\t\t<col id=\"3\" c=\"#b1de84\"/>\r\n\t\t\t<col id=\"4\" c=\"#77a850\"/>\r\n\t\t\t<col id=\"5\" c=\"#e69480\"/>\r\n\t\t\t<col id=\"6\" c=\"#d95e40\"/>\r\n\t\t\t<col id=\"7\" c=\"#aa3d22\"/>\r\n\t\t\t<col id=\"8\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"9\" c=\"#3f95aa\"/>\r\n\t\t\t<col id=\"10\" c=\"#7dbece\"/>\r\n\t\t\t<col id=\"11\" c=\"#fee99a\"/>\r\n\t\t\t<col id=\"12\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"13\" c=\"#d78028\"/>\r\n\t\t\t<col id=\"14\" c=\"#595959\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"2\" comment=\"homme: pant\">\r\n\t\t\t<col id=\"0\" c=\"#3f95aa\"/>\r\n\t\t\t<col id=\"1\" c=\"#a98e80\"/>\r\n\t\t\t<col id=\"2\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"3\" c=\"#c65555\"/>\r\n\t\t\t<col id=\"4\" c=\"#dbb38a\"/>\r\n\t\t\t<col id=\"5\" c=\"#a2a2a2\"/>\r\n\t\t\t<col id=\"6\" c=\"#595959\"/>\r\n\t\t\t<col id=\"7\" c=\"#5d6c9e\"/>\r\n\t\t\t<col id=\"8\" c=\"#969696\"/>\r\n\t\t\t<col id=\"9\" c=\"#fcf7e8\"/>\r\n\t\t\t<col id=\"10\" c=\"#ffd4de\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"3\" comment=\"homme: cheveux\">\r\n\t\t\t<col id=\"0\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"1\" c=\"#be8900\"/>\r\n\t\t\t<col id=\"2\" c=\"#997c6c\"/>\r\n\t\t\t<col id=\"3\" c=\"#68534a\"/>\r\n\t\t\t<col id=\"4\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"5\" c=\"#6c7899\"/>\r\n\t\t\t<col id=\"6\" c=\"#fbedc9\"/>\r\n\t\t\t<col id=\"7\" c=\"#f8dfa9\"/>\r\n\t\t\t<col id=\"8\" c=\"#77a850\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"4\" comment=\"homme: costard\">\r\n\t\t\t<col id=\"0\" c=\"#5d6c9e\"/>\r\n\t\t\t<col id=\"1\" c=\"#969696\"/>\r\n\t\t\t<col id=\"2\" c=\"#fcf7e8\"/>\r\n\t\t\t<col id=\"3\" c=\"#ffd4de\"/>\r\n\t\t\t<col id=\"4\" c=\"#595959\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"5\" comment=\"homme: blouson\">\r\n\t\t\t<col id=\"0\" c=\"#bf7646\"/>\r\n\t\t\t<col id=\"1\" c=\"#bf4646\"/>\r\n\t\t\t<col id=\"2\" c=\"#77a850\"/>\r\n\t\t\t<col id=\"3\" c=\"#506da8\"/>\r\n\t\t\t<col id=\"4\" c=\"#595959\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"6\" comment=\"femme: tshirt\">\r\n\t\t\t<col id=\"0\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"1\" c=\"#fbd0d0\"/>\r\n\t\t\t<col id=\"2\" c=\"#f9a8a8\"/>\r\n\t\t\t<col id=\"3\" c=\"#d95e40\"/>\r\n\t\t\t<col id=\"4\" c=\"#aa3d22\"/>\r\n\t\t\t<col id=\"5\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"6\" c=\"#3f95aa\"/>\r\n\t\t\t<col id=\"7\" c=\"#7dbece\"/>\r\n\t\t\t<col id=\"8\" c=\"#fee99a\"/>\r\n\t\t\t<col id=\"9\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"10\" c=\"#beeff3\"/>\r\n\t\t\t<col id=\"11\" c=\"#a8f0c5\"/>\r\n\t\t\t<col id=\"12\" c=\"#b1de84\"/>\r\n\t\t\t<col id=\"13\" c=\"#77a850\"/>\r\n\t\t\t<col id=\"14\" c=\"#a27ac9\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"7\" comment=\"femme: pant\">\r\n\t\t\t<col id=\"0\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"1\" c=\"#fbd0d0\"/>\r\n\t\t\t<col id=\"2\" c=\"#f9a8a8\"/>\r\n\t\t\t<col id=\"3\" c=\"#d95e40\"/>\r\n\t\t\t<col id=\"4\" c=\"#aa3d22\"/>\r\n\t\t\t<col id=\"5\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"6\" c=\"#3f95aa\"/>\r\n\t\t\t<col id=\"7\" c=\"#7dbece\"/>\r\n\t\t\t<col id=\"8\" c=\"#fee99a\"/>\r\n\t\t\t<col id=\"9\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"10\" c=\"#beeff3\"/>\r\n\t\t\t<col id=\"11\" c=\"#a8f0c5\"/>\r\n\t\t\t<col id=\"12\" c=\"#b1de84\"/>\r\n\t\t\t<col id=\"13\" c=\"#77a850\"/>\r\n\t\t\t<col id=\"14\" c=\"#a27ac9\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"8\" comment=\"femme: cheveux\">\r\n\t\t\t<col id=\"0\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"1\" c=\"#be8900\"/>\r\n\t\t\t<col id=\"2\" c=\"#997c6c\"/>\r\n\t\t\t<col id=\"3\" c=\"#68534a\"/>\r\n\t\t\t<col id=\"4\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"5\" c=\"#a27ac9\"/>\r\n\t\t\t<col id=\"6\" c=\"#fbedc9\"/>\r\n\t\t\t<col id=\"7\" c=\"#f8dfa9\"/>\r\n\t\t\t<col id=\"8\" c=\"#ffbab3\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"9\" comment=\"femme: accessoire\">\r\n\t\t\t<col id=\"0\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"1\" c=\"#F9A8A8\"/>\r\n\t\t\t<col id=\"2\" c=\"#FFD200\"/>\r\n\t\t\t<col id=\"3\" c=\"#B1DE84\"/>\r\n\t\t\t<col id=\"4\" c=\"#C468DB\"/>\r\n\t\t\t<col id=\"5\" c=\"#8FCEF8\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"10\" comment=\"homme: motifs\">\r\n\t\t\t<col id=\"0\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"1\" c=\"#beeff3\"/>\r\n\t\t\t<col id=\"2\" c=\"#a8f0c5\"/>\r\n\t\t\t<col id=\"3\" c=\"#b1de84\"/>\r\n\t\t\t<col id=\"4\" c=\"#77a850\"/>\r\n\t\t\t<col id=\"5\" c=\"#e69480\"/>\r\n\t\t\t<col id=\"6\" c=\"#d95e40\"/>\r\n\t\t\t<col id=\"7\" c=\"#aa3d22\"/>\r\n\t\t\t<col id=\"8\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"9\" c=\"#3f95aa\"/>\r\n\t\t\t<col id=\"10\" c=\"#7dbece\"/>\r\n\t\t\t<col id=\"11\" c=\"#fee99a\"/>\r\n\t\t\t<col id=\"12\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"13\" c=\"#d78028\"/>\r\n\t\t\t<col id=\"14\" c=\"#595959\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"11\" comment=\"femme: motifs\">\r\n\t\t\t<col id=\"0\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"1\" c=\"#beeff3\"/>\r\n\t\t\t<col id=\"2\" c=\"#a8f0c5\"/>\r\n\t\t\t<col id=\"3\" c=\"#b1de84\"/>\r\n\t\t\t<col id=\"4\" c=\"#77a850\"/>\r\n\t\t\t<col id=\"5\" c=\"#e69480\"/>\r\n\t\t\t<col id=\"6\" c=\"#d95e40\"/>\r\n\t\t\t<col id=\"7\" c=\"#aa3d22\"/>\r\n\t\t\t<col id=\"8\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"9\" c=\"#3f95aa\"/>\r\n\t\t\t<col id=\"10\" c=\"#7dbece\"/>\r\n\t\t\t<col id=\"11\" c=\"#fee99a\"/>\r\n\t\t\t<col id=\"12\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"13\" c=\"#d78028\"/>\r\n\t\t\t<col id=\"14\" c=\"#595959\"/>\r\n\t\t</palette>\r\n\r\n\t\t<palette id=\"12\" comment=\"ratures pantalon\">\r\n\t\t\t<col id=\"0\" c=\"#fff8f7\"/>\r\n\t\t\t<col id=\"1\" c=\"#beeff3\"/>\r\n\t\t\t<col id=\"2\" c=\"#a8f0c5\"/>\r\n\t\t\t<col id=\"3\" c=\"#b1de84\"/>\r\n\t\t\t<col id=\"4\" c=\"#77a850\"/>\r\n\t\t\t<col id=\"5\" c=\"#e69480\"/>\r\n\t\t\t<col id=\"6\" c=\"#d95e40\"/>\r\n\t\t\t<col id=\"7\" c=\"#aa3d22\"/>\r\n\t\t\t<col id=\"8\" c=\"#fd8535\"/>\r\n\t\t\t<col id=\"9\" c=\"#3f95aa\"/>\r\n\t\t\t<col id=\"10\" c=\"#7dbece\"/>\r\n\t\t\t<col id=\"11\" c=\"#fee99a\"/>\r\n\t\t\t<col id=\"12\" c=\"#ffd200\"/>\r\n\t\t\t<col id=\"13\" c=\"#d78028\"/>\r\n\t\t\t<col id=\"14\" c=\"#595959\"/>\r\n\t\t</palette>\r\n\r\n\r\n\t</palettes>\r\n</bdata>"] }]);
      set(read(clip, "[8X6+"), "ContextMenuItem", get(read(clip, "_global"), "ContextMenuItem"));
      set(get(read(clip, "[8X6+"), "7]AJ"), " p)sT", 0);
      set(get(read(clip, "[8X6+"), "7]AJ"), ")Sdm5(", null);
      set(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt", ",");
      set(read(clip, "6DWrh"), "(L(", 3);
      set(read(clip, "6DWrh"), " -lL", 1);
      set(read(clip, "6DWrh"), "+nXT", 2);
      set(read(clip, "6DWrh"), "*CCyK", 0);
      set(read(clip, "6DWrh"), "*aXx0(", "avatar.swf");
      set(read(clip, "6DWrh"), ")ORdT", 30);
      set(read(clip, "6DWrh"), "72(A7", 0);
      set(read(clip, "980Sb"), "1_VU", 9);
      set(read(clip, "980Sb"), "2_VU", 52);
      set(read(clip, "980Sb"), ")OOUB", 4);
      set(read(clip, ";T2LY"), "}-B2", call(read(clip, "7]AJ"), "0D 6"));
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];
