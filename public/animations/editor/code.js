// Généré depuis editor.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callValue, caught, create, extend, get, getTime, isInstance, namesOf, openUrl, random, read, remove, set, setProperty, toText, trace, turn, typeOf, write,
}) => [
  // sprite 3, frame 9
  function (clip) {
    let r0;
    if (read(clip, "*") != null) {
      write(clip, "*", amount(read(clip, "*")) * 0.75);
    } else {
      write(clip, "*", 1);
    }
    write(clip, "(", amount(call(read(clip, "Math"), "random")) * 6.28);
    write(clip, "+", random(16));
    setProperty(clip, "", 0, amount(call(read(clip, "Math"), "cos", read(clip, "("))) * amount(read(clip, "+")));
    setProperty(clip, "", 1, amount(call(read(clip, "Math"), "sin", read(clip, "("))) * amount(read(clip, "+")));
    r0 = (100 - amount(read(clip, "+")) * 4) * amount(read(clip, "*"));
    setProperty(clip, "", 3, r0);
    setProperty(clip, "", 2, r0);
  },
  // sprite 9, frame 44
  function (clip) {
    clip.stop();
  },
  // sprite 40, frame 21
  function (clip) {
    clip.stop();
    call(clip, "removeMovieClip");
  },
  // sprite 87, frame 44
  function (clip) {
    clip.stop();
  },
  // sprite 93, frame 44
  function (clip) {
    clip.stop();
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, r3, t26, t27, t28, t29, t30, t31, t32, t33, t34, t35, t36, t37, t38, t39, t40, t41, t42, t43, t44, t45;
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
    };
    write(clip, "4rH6a", r0);
    set(r0, "__name__", ["4rH6a"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";Bkn9", function f63(r2) {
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
    set(r0, "+M;(j", function f64(r2) {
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
    set(r0, "2*3q", function f65(r2) {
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
    set(r0, "{+M,2", function f66(r2) {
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
    set(r0, "[qvZt", function f67(r2, r3) {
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
    set(r0, ")-B9J", function f68(r2, r3) {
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
    set(r0, "9LZa5", function f69(r2, r3) {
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
    set(r0, "]oME1", function f70(r2) {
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
    set(r0, "{GzF5", function f71(r2) {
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
    set(r0, "=mFB", function f72(r2) {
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
    set(r0, "7nC=", function f73(r2, r3, r4) {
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
    set(r0, " SD5", function f74(r2, r3, r4) {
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
    set(r0, "}wUHz", function f75(r2, r3, r4) {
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
    set(r0, "7dz{,", function f76(r2, r3) {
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
    set(r0, "(oN7]", function f77(r2, r3) {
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
    set(r0, "[+5", function f78(r2, r3) {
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
    r0 = function f79() {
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
    set(r0, "-_uu0", function f80(r2) {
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
    set(r0, "*B4i3", function f81(r2) {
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
    set(r0, "}QZMc", function f82() {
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
    set(r0, "4 neB", function f83(r2) {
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
    set(r0, "8JS]H", function f84(r2) {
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
    set(r0, "7+;C;(", function f85(r2) {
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
    set(r0, "+K()=(", function f86(r2) {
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
    set(r0, "=+J*l", function f87(r2) {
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
    set(r0, "1UX*A", function f88(r2) {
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
    set(r1, "(y1}1(", function f89(r2) {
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
    set(r1, "1,fxn", function f90() {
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
    set(r1, " p[2,(", function f91() {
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
          r3 = { "7-,": get(get(this, "__x"), "firstChild"), "1ll a": function f92() {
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
          }, "7Y-7": function f93() {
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
    set(r1, ")H2q]", function f94(v3_KV) {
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
          r3 = { "7-,": get(get(this, "__x"), "firstChild"), "1ll a": function f95() {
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
          }, "7Y-7": function f96() {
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
    set(r1, " Ff_G", function f97(r2) {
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
    set(r1, "]Xdu0(", function f98() {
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
    set(r1, "6ph63", function f99() {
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
    set(r1, "6Y3", function f100(r2) {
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
    set(r1, "]Scx3(", function f101() {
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
    set(r1, "*B+7I", function f102() {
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
    set(r1, "5Lia2(", function f103() {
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
    set(r1, "54wb,", function f104(r2, r3) {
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
    set(r1, "iterator", function f105() {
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
          r3 = { "7-,": get(get(this, "__x"), "firstChild"), "1ll a": function f106() {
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
          }, "7Y-7": function f107() {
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
    set(r1, "0ENPA", function f108(r2) {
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
    set(r1, "}q,*W", function f109(r2) {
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
    set(r1, "7NJ", function f110(r2, r3) {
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
    set(r1, "=EH]o", function f111(r2) {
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
    set(r1, " _U 1", function f112(r2) {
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
    set(r1, "toString", function f113() {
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
    r0 = function f114() {
    };
    set(read(clip, "[8X6+"), "1ni", r0);
    set(r0, "__name__", ["[8X6+", "1ni"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "_global", null);
    set(r0, "_root", null);
    set(r0, "0]Ss)", null);
    set(r0, ")2I7S", null);
    set(r0, "-[Ra6", function f115(r2) {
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
    set(r0, "[8N,", function f116(r2) {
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
    set(r0, "9jX3L", function f117(r2, r3) {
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
    set(r0, ";AI]A", function f118(r2, r3) {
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
    set(r0, "0oxy3", function f119(r2, r3) {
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
    set(r0, "6{1o=(", function f120() {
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
    set(r0, "6vCsj", function f121() {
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
    set(r0, "}0fUr", function f122(r2, r3) {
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
    set(r0, "4x-4", function f123(r2) {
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
    set(r0, "4}6gG(", function f124(r2) {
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
    r0 = function f125(r2) {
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
    set(r1, ",_9t", function f126(r2) {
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
    set(r1, "=Yp(A(", function f127(r2) {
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
    set(r1, "8p-a5", function f128(r2) {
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
    set(r1, "3mgoZ", function f129(r2) {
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
    set(r1, "7L{n7", function f130(r2, r3) {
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
    set(r1, "{Fg*U", function f131(r2, r3) {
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
    set(r1, "4=oVd", function f132(r2, r3) {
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
    r0 = function f133() {
      let r3, r4, r5, t1, r6, r0;
      call(read(clip, "$s"), "push", "CafeBouille::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        callSuper(f133, this);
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
    set(r1, "}84nD", function f134() {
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
    set(r1, "=nrj+", function f135() {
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
    set(r1, ")d,]*(", function f136(r2) {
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
    set(r1, "5FY ;(", function f137() {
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
    set(r1, "{}B5", function f138(r2) {
      let v4_K, r3, r0;
      call(read(clip, "$s"), "push", "CafeBouille::load");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "}J", r2);
        v4_K = this;
        set(this, "0OA", create(get(read(clip, "[8X6+"), "MovieClipLoader")));
        set(get(this, "0OA"), "onLoadComplete", callValue(read(clip, "]6=8H("), ")6aAs", this));
        set(get(this, "0OA"), "onLoadInit", callValue(read(clip, "]6=8H("), ")6aAs", this));
        set(get(this, "0OA"), "onLoadError", function f139(r2, r3) {
          let r4, r0;
          call(read(clip, "$s"), "push", "CafeBouille::load@57");
          r4 = get(read(clip, "$s"), "length");
          try {
            call(v4_K, "7dK]g", r3);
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
    set(r1, ")6aAs", function f140(r2) {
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
    set(r1, ";M42+(", function f141(r2) {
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
    set(r1, "8g}n7", function f142(r2) {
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
    set(r1, ";Gx{r", function f143(r2) {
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
    set(r1, "3U*}=(", function f144(r2) {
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
    set(r1, "]zzH6", function f145(r2, r3) {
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
    set(r1, "87vE7(", function f146() {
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
    r0 = function f147() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5sgUD(", function f148(r2, r3) {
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
    set(r0, "+Da3+", function f149(r2, r3) {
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
    set(r0, ")BnwT", function f150(r2, r3, r4) {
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
    set(r0, "8VmMl", function f151(r2, r3, r4) {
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
    set(r0, "6cXX(", function f152(r2) {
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
    set(r0, ")otIJ", function f153(r2) {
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
    set(r0, "4-v40", function f154(r2, r3) {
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
    set(r0, ";VOZn", function f155(r2, r3) {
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
    set(r0, "+WZ;m", function f156(r2) {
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
    set(r0, "7t4B (", function f157(r2, r3) {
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
    set(r0, "+QD*", function f158(r2) {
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
    set(r0, "+okqK(", function f159(v5) {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "Reflect::makeVarArgs");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = function f160() {
          let r2, r3, r0;
          call(read(clip, "$s"), "push", "Reflect::makeVarArgs@416");
          r2 = get(read(clip, "$s"), "length");
          try {
            r3 = callValue(v5, argumentsOf(arguments, f160));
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
    r0 = function f161(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, ")2fr3", r2);
        set(this, "}Zms3", create(read(clip, "Array")));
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
    set(read(clip, "9K"), "+7U K", r0);
    set(r0, "__name__", ["9K", "+7U K"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*=_p_", function f162(r2, r3) {
      let r4, r5, r6, r7, r8, t1, r9, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::attach");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(this, "-fC3a", r3);
        r6 = get(r5, "9oK");
        r7 = get(r5, "7-,");
        if (r7 != 1000) {
          t1 = get(get(read(clip, "9K"), "+7U K"), "}Sgx4");
          set(get(read(clip, "9K"), "+7U K"), "}Sgx4", +amount(get(get(read(clip, "9K"), "+7U K"), "}Sgx4")) + 1);
          r8 = toText(r2) + "@" + toText(t1);
          r9 = call(get(this, ")2fr3"), "attachMovie", r2, r8, add(r7, amount(r3) * 1000), null);
          set(r6, r7, r9);
          set(r5, "7-,", add(r7, 1));
          call(read(clip, "$s"), "pop");
          return r9;
        } else {
          call(this, "]bu40", r3);
          r8 = call(this, "*=_p_", r2, r3);
          call(read(clip, "$s"), "pop");
          return r8;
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
    set(r1, ";_dAm", function f163(r2, r3) {
      let r4, r5, r6, r7, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::attachBitmap");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(this, "-fC3a", r3);
        r6 = get(r5, "9oK");
        r7 = get(r5, "7-,");
        if (r7 != 1000) {
          call(get(this, ")2fr3"), "attachBitmap", r2, add(r7, amount(r3) * 1000));
          set(r6, r7, null);
          set(r5, "7-,", add(r7, 1));
          call(read(clip, "$s"), "pop");
        } else {
          call(this, "]bu40", r3);
          call(this, ";_dAm", r2, r3);
          call(read(clip, "$s"), "pop");
          return undefined;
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
    set(r1, "+tq5)", function f164(r2) {
      let r3, r4, r5, r6, r7, t1, r8, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::clear");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(this, "-fC3a", r2);
        r5 = get(r4, "9oK");
        r6 = 0;
        r7 = get(r4, "7-,");
        while (amount(r6) < amount(r7)) {
          turn();
          t1 = r6;
          r6 = +amount(r6) + 1;
          r8 = t1;
          call(get(r5, r8), "removeMovieClip");
        }
        set(r4, "7-,", 0);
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
    set(r1, "]bu40", function f165(r2) {
      let r3, r4, r5, r6, r7, r8, r9, t1, r10, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::compact");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(get(this, "}Zms3"), r2);
        r5 = get(r4, "9oK");
        r6 = 0;
        r7 = amount(r2) * 1000;
        r8 = 0;
        r9 = get(r4, "7-,");
        while (amount(r8) < amount(r9)) {
          turn();
          t1 = r8;
          r8 = +amount(r8) + 1;
          r10 = t1;
          if (get(get(r5, r10), "_name") != null) {
            call(get(r5, r10), "swapDepths", add(r7, r6));
            set(r5, r6, get(r5, r10));
            r6 = +amount(r6) + 1;
          }
        }
        set(r4, "7-,", r6);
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
    set(r1, ",}2X (", function f166() {
      let r2, r3, r4, t1, r5, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::destroy");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = 0;
        r4 = get(get(this, "}Zms3"), "length");
        while (amount(r3) < amount(r4)) {
          turn();
          t1 = r3;
          r3 = +amount(r3) + 1;
          r5 = t1;
          call(this, "+tq5)", r5);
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
    set(r1, "18wU*", function f167(r2) {
      let r3, r4, r5, r6, r7, t1, r8, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::empty");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(this, "-fC3a", r2);
        r5 = get(r4, "9oK");
        r6 = get(r4, "7-,");
        if (r6 != 1000) {
          t1 = get(get(read(clip, "9K"), "+7U K"), "}Sgx4");
          set(get(read(clip, "9K"), "+7U K"), "}Sgx4", +amount(get(get(read(clip, "9K"), "+7U K"), "}Sgx4")) + 1);
          r7 = "empty@" + toText(t1);
          r8 = call(get(this, ")2fr3"), "createEmptyMovieClip", r7, add(r6, amount(r2) * 1000));
          set(r5, r6, r8);
          set(r4, "7-,", add(r6, 1));
          call(read(clip, "$s"), "pop");
          return r8;
        } else {
          call(this, "]bu40", r2);
          r7 = call(this, "18wU*", r2);
          call(read(clip, "$s"), "pop");
          return r7;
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
    set(r1, "]1sj+", function f168() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::getMC");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(this, ")2fr3");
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
    set(r1, "-fC3a", function f169(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::getPlan");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = get(get(this, "}Zms3"), r2);
        if (r4 == null) {
          r4 = { "9oK": create(read(clip, "Array")), "7-,": 0 };
          set(get(this, "}Zms3"), r2, r4);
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
    set(r1, "08M8", function f170(r2) {
      let r3, r4, r5, r6, r7, r8, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::over");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(r2, "getDepth");
        r5 = call(read(clip, "Math"), "floor", amount(r4) / 1000);
        r6 = call(this, "-fC3a", r5);
        r7 = get(r6, "9oK");
        r8 = amount(r4) % 1000;
        if (get(r7, r8) == r2) {
          set(r7, r8, null);
          if (get(r6, "7-,") == 1000) {
            call(this, "]bu40", r5);
          }
          r4 = get(r6, "7-,");
          set(r6, "7-,", +amount(get(r6, "7-,")) + 1);
          call(r2, "swapDepths", add(r4, amount(r5) * 1000));
          set(r7, r4, r2);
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
    set(r1, "}Zms3", null);
    set(r1, "(GbB}", function f171(r2, r3) {
      let r4, r5, r6, r7, r8, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::reserve");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(this, "-fC3a", r3);
        r6 = get(r5, "9oK");
        r7 = get(r5, "7-,");
        if (r7 != 1000) {
          set(r6, r7, r2);
          set(r5, "7-,", add(r7, 1));
          r8 = add(r7, amount(r3) * 1000);
          call(read(clip, "$s"), "pop");
          return r8;
        } else {
          call(this, "]bu40", r3);
          r8 = call(this, "(GbB}", r2, r3);
          call(read(clip, "$s"), "pop");
          return r8;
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
    set(r1, ")2fr3", null);
    set(r1, "+2NA", function f172(r2, r3) {
      let r4, t1, t2, r5, r6, r7, r8, r9, t3, r10, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::swap");
      r4 = get(read(clip, "$s"), "length");
      try {
        t1 = amount(call(r2, "getDepth")) / 1000;
        t2 = read(clip, "Math");
        r5 = call(t2, "floor", t1);
        if (r5 != r3) {
          r6 = call(this, "-fC3a", r5);
          r7 = get(r6, "9oK");
          r8 = 0;
          r9 = get(r6, "7-,");
          while (amount(r8) < amount(r9)) {
            turn();
            t3 = r8;
            r8 = +amount(r8) + 1;
            r10 = t3;
            if (get(r7, r10) == r2) {
              set(r7, r10, null);
              break;
            }
          }
          call(r2, "swapDepths", call(this, "(GbB}", r2, r3));
          call(read(clip, "$s"), "pop");
        } else {
          call(read(clip, "$s"), "pop");
          return undefined;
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
    set(r1, "}oQA7", function f173(r2) {
      let r3, r4, r5, r6, r7, r8, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::under");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(r2, "getDepth");
        r5 = call(read(clip, "Math"), "floor", amount(r4) / 1000);
        r6 = call(this, "-fC3a", r5);
        r7 = get(r6, "9oK");
        r8 = amount(r4) % 1000;
        if (get(r7, r8) == r2) {
          set(r7, r8, null);
          call(r7, "unshift", r2);
          set(r6, "7-,", +amount(get(r6, "7-,")) + 1);
          call(this, "]bu40", r5);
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
    set(r1, "9(K ;", function f174(r2) {
      let r3, r4, r5, r6, r7, r8, t1, r9, r10, r11, r12, r13, r0;
      call(read(clip, "$s"), "push", "mt.DepthManager::ysort");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(this, "-fC3a", r2);
        r5 = get(r4, "9oK");
        r6 = get(r4, "7-,");
        r7 = -99999999;
        r8 = 0;
        while (amount(r8) < amount(r6)) {
          turn();
          t1 = r8;
          r8 = +amount(r8) + 1;
          r9 = t1;
          r10 = get(r5, r9);
          r11 = get(r10, "_y");
          if (amount(r11) < amount(r7)) {
            r12 = r9;
            while (amount(r12) > 0) {
              turn();
              r13 = get(r5, amount(r12) - 1);
              if (amount(get(r13, "_y")) > amount(r11)) {
                set(r5, r12, r13);
                call(r10, "swapDepths", r13);
                r12 = +amount(r12) - 1;
              } else {
                set(r5, r12, r10);
                break;
              }
            }
            if (r12 == 0) {
              set(r5, 0, r10);
            }
          } else {
            r7 = r11;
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
    r0 = function f175() {
    };
    set(read(clip, " D(1"), "]{i", r0);
    set(r0, "__name__", [" D(1", "]{i"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "-[Ra6", function f176(r2, r3) {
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
    set(r0, "+tq5)", function f177() {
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
    set(r0, "(H5 S", function f178(r2) {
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
    r0 = function f179() {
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
    set(r1, "*](", function f180(r2) {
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
    set(r1, "5b)fM", function f181(r2) {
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
    set(r1, "]}gvR", function f182(r2, r3, r4) {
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
    set(r1, "toString", function f183() {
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
    r0 = function f184() {
    };
    write(clip, "7]AJ", r0);
    set(r0, "__name__", ["7]AJ"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "0D 6", function f185() {
      let r2, r3, r4, r0;
      call(read(clip, "$s"), "push", "Boot::main");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(read(clip, "[8X6+"), "1ni"), "_root");
        r4 = create(read(clip, "980Sb"), r3);
        set(r3, "onEnterFrame", callValue(read(clip, "]6=8H("), "0D 6", r4));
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
    r0 = function f186() {
    };
    set(read(clip, " D(1"), "4diaE", r0);
    set(r0, "__name__", [" D(1", "4diaE"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1H 6", function f187(r2, r3) {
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
    set(r0, "+]W33", function f188(r2) {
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
    set(r0, "}q4]6", function f189(r2) {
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
    set(r0, "*](", function f190(r2, r3) {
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
    set(r0, "0tJ", function f191(r2, r3) {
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
    set(r0, ",zA", function f192(r2, r3) {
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
    set(r0, "-;-", function f193(r2, r3) {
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
    set(r0, "6lA", function f194(r2, r3) {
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
    set(r0, "{TJ", function f195(r2, r3) {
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
    set(r0, "+UJ", function f196(r2, r3) {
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
    set(r0, "04HC", function f197(r2, r3) {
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
    set(r0, "0u(", function f198(r2, r3) {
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
    set(r0, "(P", function f199(r2, r3) {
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
    set(r0, "*5R", function f200(r2, r3) {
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
    set(r0, "7{B", function f201(r2) {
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
    set(r0, "*[4V=", function f202(r2) {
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
    set(r0, "4-v40", function f203(r2, r3) {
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
    r0 = function f204(r2, r3) {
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
    set(r0, "[74p", function f205(r2) {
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
    set(r0, "-ZDoX", function f206(r2) {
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
    set(r0, ")0i]8(", function f207(r2) {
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
    set(r1, ";u;)", function f208(r2, r3, r4, r5) {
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
    set(r1, "4-v40", function f209(r2) {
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
    set(r1, "6Y3", function f210(r2) {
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
    set(r1, "8;0{_", function f211() {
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
    set(r1, ";mL2a", function f212(r2, r3) {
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
    set(r1, "7NJ", function f213(r2, r3) {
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
    set(r1, "0tJ", function f214(r2, r3) {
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
    set(r1, "toString", function f215() {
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
    r0 = function f216() {
    };
    set(get(read(clip, " D(1"), "7B"), " t8Pz", r0);
    set(r0, "__name__", [" D(1", "7B", " t8Pz"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1xzjD", null);
    set(r1, "2C+6)", function f217() {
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
    set(r1, "6zx6+", function f218() {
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
    set(r1, "0m6L)", function f219(r2) {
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
    set(r1, "1OoLV", function f220(r2) {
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
    set(r1, "+jMb8", function f221(r2) {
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
    set(r1, "+42Ki", function f222(r2) {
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
    set(r1, "}BM9H(", function f223(r2, r3, r4) {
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
    set(r1, "8Cl_]", function f224(r2) {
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
    set(r1, "+ImfE(", function f225(r2) {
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
    set(r1, "6aUe8(", function f226(r2, r3, r4) {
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
    set(r1, "1j}cC(", function f227(r2, r3) {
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
    set(r1, "*oucC(", function f228(r2) {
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
    set(r1, " mucC(", function f229(r2) {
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
    set(r1, "{jucC(", function f230(r2) {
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
    set(r1, "]jucC(", function f231(r2) {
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
    set(r1, "9(uQi", function f232(r2) {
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
    set(r1, "6d7tY", function f233(r2) {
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
    set(r1, "+HKQ7(", function f234(r2) {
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
    set(r1, "(FKQ7(", function f235(r2) {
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
    set(r1, " DKQ7(", function f236(r2) {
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
    r0 = function f237(r2, r3) {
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
    set(r1, "1ll a", function f238() {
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
    set(r1, "7Y-7", function f239() {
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
    set(r0, "7Cv3k", function f240(r2) {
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
    r0 = function f241() {
    };
    write(clip, "3Wt", r0);
    set(r0, "__name__", ["3Wt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "=B", function f242(r2, r3) {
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
    set(r0, "+_PpF", function f243(r2) {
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
    set(r0, "9n6", function f244(r2) {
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
    set(r0, ",Iq1+(", function f245(r2) {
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
    set(r0, "}KlBo", function f246(r2) {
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
    set(r0, "random", function f247(r2) {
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
    r0 = function f248() {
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
    set(r1, "*](", function f249(r2) {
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
    set(r1, "+tq5)", function f250() {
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
    set(r1, "8UMQ(", function f251(r2) {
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
    set(r1, "5qt3+", function f252() {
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
    set(r1, "6k9+D", function f253() {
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
    set(r1, "iterator", function f254() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "List::iterator");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = { "1": get(this, "1"), "1ll a": function f255() {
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
        }, "7Y-7": function f256() {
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
    set(r1, ",QC3", function f257(r2) {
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
    set(r1, "0f 5", function f258() {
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
    set(r1, "(KA", function f259(r2) {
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
    set(r1, "1AF", function f260() {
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
    set(r1, "push", function f261(r2) {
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
    set(r1, "0ENPA", function f262(r2) {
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
    set(r1, "toString", function f263() {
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
    r0 = function f264() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f265(r2, r3, r4) {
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
    set(r0, ")GiA", function f266(r2, r3) {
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
    set(r0, "0Yj1", function f267(r2, r3) {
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
    set(r0, "=7I", function f268(r2, r3) {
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
    r0 = function f269() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f270(r2, r3) {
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
    set(r0, ")153L", function f271(r2, r3) {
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
    set(r0, "=0rPi", function f272(r2, r3) {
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
    r0 = function f273() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f274(r2) {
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
    set(r0, "4bfMH(", function f275(r2) {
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
    set(r0, "2ya 0(", function f276(r2) {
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
    set(r0, "{mMU7(", function f277(r2) {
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
    set(r0, ";CYOh", function f278(r2, r3, r4, r5) {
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
    set(r0, "(H5 S", function f279(r2, r3, r4) {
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
    set(r0, "+Dqv=(", function f280(r2, r3, r4) {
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
    set(r0, "}*Hki", function f281(r2, r3, r4) {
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
    set(r0, "82z7S", function f282(r2) {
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
    set(r0, ",JBe0", function f283(r2, r3) {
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
    r0 = function f284() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f285(r2, r3, r4) {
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
    r0 = function f286() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f287(r2, r3, r4, r5, r6) {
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
    set(r0, "-A=)", function f288(r2, r3, r4) {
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
    set(r0, "=4H0", function f289(r2, r3, r4, r5, r6) {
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
    r0 = function f290(r2, r3, r4, r5) {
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
    set(r1, "*QP3L", function f291(r2) {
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
    r0 = function f292() {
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
    set(r1, "toString", function f293() {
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
    r0 = function f294() {
    };
    set(read(clip, " D(1"), "]1[YY", r0);
    set(r0, "__name__", [" D(1", "]1[YY"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5hus0", null);
    set(r0, "}Ls+{", function f295() {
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
    set(r0, "+xF]K", function f296(r2) {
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
    set(r0, "+bF)L(", function f297(r2) {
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
    r0 = function f298() {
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
    set(r1, "+bF)L(", function f299() {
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
    set(r1, "+42Ki", function f300(r2) {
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
    set(r1, "}BM9H(", function f301(r2, r3, r4) {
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
    r0 = function f302(r2) {
      let r3, r4, r5, t1, t2, r0;
      call(read(clip, "$s"), "push", "Manager::new");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "-iB=", r2);
        set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
        r4 = call(get(this, "32"), "*=_p_", "mc_bg", get(read(clip, "980Sb"), "4MvcB"));
        set(r4, "_x", 5);
        set(r4, "_y", 5);
        set(this, "}} 3,", get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "gfx"));
        set(read(clip, "980Sb"), "=g-B7", get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "url"));
        if (get(read(clip, "980Sb"), "=g-B7") == null) {
          call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "url not found", { "fileName": "Manager.hx", "lineNumber": 143, "className": "Manager", "methodName": "new" });
        }
        if (get(this, "}} 3,") == null) {
          set(this, "=zd+=", call(get(this, "32"), "*=_p_", "mc_welcome", get(read(clip, "980Sb"), ",cvxD(")));
          call(get(this, "=zd+="), "stop");
          set(this, "3lcv (", 32 * 4);
        }
        set(this, "=z;p{", call(get(this, "32"), "18wU*", get(read(clip, "980Sb"), ";i1=H")));
        set(this, ");-", get(read(clip, "6DWrh"), "*CCyK"));
        set(this, "8y=Vq", create(read(clip, "Array")));
        set(this, "7ZoIC", create(read(clip, "Array")));
        set(this, "3J8w1", create(read(clip, "Array")));
        set(this, "+saTU", create(read(clip, "Array")));
        set(this, "(1sy3", create(read(clip, "Array")));
        set(this, "-CMP2", create(read(clip, "Array")));
        call(get(read(clip, " D(1"), "]{i"), "(H5 S", 16777215);
        r5 = get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "avatarurl");
        if (r5 != null) {
          set(read(clip, "6DWrh"), "*aXx0(", r5);
        } else {
          set(read(clip, "6DWrh"), "*aXx0(", "../swf/avatar.swf");
        }
        set(this, "=c(oJ", create(read(clip, "6DWrh")));
        t1 = call(get(read(clip, " D(1"), "]1[YY"), "+xF]K", "xml_bdata");
        t2 = get(this, "=c(oJ");
        call(t2, ";M42+(", t1);
        set(get(this, "=c(oJ"), "[A}}Y", "0,0,0,0,0,0,0,0,2,0,0,0,3,0,3,6,6,0");
        set(get(this, "=c(oJ"), "+SK-C(", callValue(read(clip, "]6=8H("), "+SK-C(", this));
        set(get(this, "=c(oJ"), "7dK]g", callValue(read(clip, "]6=8H("), "7dK]g", this));
        call(get(this, "=c(oJ"), "{}B5", get(this, "=z;p{"));
        call(this, "6Vp_1(", get(read(clip, "980Sb"), ")Y{WM"));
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
    set(r1, "=;u{6(", function f303(r2, r3, r4, r5) {
      let r6, r7, r0;
      call(read(clip, "$s"), "push", "Manager::attachInput");
      r6 = get(read(clip, "$s"), "length");
      try {
        r7 = call(get(this, "32"), "*=_p_", "mc_button", get(read(clip, "980Sb"), ";i1=H"));
        set(get(r7, "+Da3+"), "text", r2);
        set(r7, "0*3+1", r2);
        call(this, ")73+l", r7, r3, r4, r5);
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
    set(r1, ",Mqv4", function f304() {
      let r2, t1, t2, t3, t4, r3, t5, s0, r4, t6, t7, t8, t9, r0;
      call(read(clip, "$s"), "push", "Manager::attachInterface");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(this, "-7PG2");
        if (get(this, "7-xQi") == get(read(clip, "980Sb"), ")Y{WM")) {
          set(get(get(this, "=c(oJ"), "}J"), "_y", -500);
          r3 = call(get(this, "32"), "*=_p_", "mc_loading", get(read(clip, "980Sb"), ";i1=H"));
          call(get(this, "7ZoIC"), "push", r3);
        } else {
          set(get(get(this, "=c(oJ"), "}J"), "_x", get(read(clip, "980Sb"), "0VY"));
          set(get(get(this, "=c(oJ"), "}J"), "_y", add(get(read(clip, "980Sb"), "1VY"), 7));
          t1 = callValue(read(clip, "]6=8H("), ";_;cA", this);
          t2 = add(get(read(clip, "980Sb"), "1VY"), 38);
          t3 = add(get(read(clip, "980Sb"), "0VY"), 2);
          t4 = call(get(this, "32"), "*=_p_", "mc_rotate", get(read(clip, "980Sb"), ";i1=H"));
          call(this, ")73+l", t4, t3, t2, t1);
        }
        r3 = get(this, "7-xQi");
        if (r3 == get(read(clip, "980Sb"), "1)[74")) {
          set(this, "71dPX", call(get(this, "32"), "*=_p_", "mc_h", get(read(clip, "980Sb"), ";i1=H")));
          t6 = callValue(read(clip, "]6=8H("), "*x9[C(", this);
          t7 = get(this, "71dPX");
          call(this, ")73+l", t7, 90, 180, t6);
          if (call(this, "5,2[J(")) {
            call(get(this, "71dPX"), "gotoAndStop", 3);
          }
          set(this, "(=Kho", call(get(this, "32"), "*=_p_", "mc_f", get(read(clip, "980Sb"), ";i1=H")));
          if (call(this, "7{)ZN")) {
            call(get(this, "(=Kho"), "gotoAndStop", 3);
          }
          t8 = callValue(read(clip, "]6=8H("), "[iXMz", this);
          t9 = get(this, "(=Kho");
          call(this, ")73+l", t9, 160, 180, t8);
        } else if (r3 == get(read(clip, "980Sb"), "9wew]")) {
          r4 = this;
          call(this, "]Pqp3", amount(get(read(clip, "980Sb"), "0VY")) - 50, amount(get(read(clip, "980Sb"), "1VY")) - 60, get(read(clip, "980Sb"), "6QQiG("));
          call(this, "{t[n3", add(get(read(clip, "980Sb"), "0VY"), 57), amount(get(read(clip, "980Sb"), "1VY")) - 60, get(read(clip, "980Sb"), "6QQiG("));
          call(this, "]Pqp3", amount(get(read(clip, "980Sb"), "0VY")) - 50, amount(get(read(clip, "980Sb"), "1VY")) - 30, get(read(clip, "980Sb"), "7dDG3"));
          call(this, "{t[n3", add(get(read(clip, "980Sb"), "0VY"), 57), amount(get(read(clip, "980Sb"), "1VY")) - 30, get(read(clip, "980Sb"), "7dDG3"));
          call(this, "]Pqp3", amount(get(read(clip, "980Sb"), "0VY")) - 50, add(get(read(clip, "980Sb"), "1VY"), 0), get(read(clip, "980Sb"), "{wWaG("));
          call(this, "{t[n3", add(get(read(clip, "980Sb"), "0VY"), 57), add(get(read(clip, "980Sb"), "1VY"), 0), get(read(clip, "980Sb"), "{wWaG("));
        }
        if (amount(get(this, "7-xQi")) > amount(get(read(clip, "980Sb"), "1)[74"))) {
          call(this, "=;u{6(", "< Retour", 10, 210, callValue(read(clip, "]6=8H("), " HtyM", this));
        }
        t5 = amount(get(this, "7-xQi")) > amount(get(read(clip, "980Sb"), "]Ukm]"));
        s0 = t5;
        if (t5) {
          s0 = amount(get(this, "7-xQi")) < amount(get(read(clip, "980Sb"), "1x(KM"));
        }
        if (s0) {
          call(this, "=;u{6(", "Continuer >", 130, 210, callValue(read(clip, "]6=8H("), "]k)wC", this));
        }
        if (get(this, "7-xQi") == get(read(clip, "980Sb"), "1x(KM")) {
          call(this, "=;u{6(", "JOUER !", 130, 210, callValue(read(clip, "]6=8H("), "8y5hj", this));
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
    set(r1, "{t[n3", function f305(r2, r3, v6_B) {
      let v7_K, r4, r5, r0;
      call(read(clip, "$s"), "push", "Manager::attachNext");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(get(this, "32"), "*=_p_", "mc_next", get(read(clip, "980Sb"), ";i1=H"));
        v7_K = this;
        call(this, ")73+l", r5, r2, r3, function f306() {
          let r2, r0;
          call(read(clip, "$s"), "push", "Manager::attachNext@263");
          r2 = get(read(clip, "$s"), "length");
          try {
            call(v7_K, "9]dzy", v6_B);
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
        set(get(this, "-CMP2"), v6_B, r5);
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
    set(r1, "{zDJM", function f307(r2, v8_5F, r3, r4) {
      let r5, r6, r7, t1, t2, r8, r9, r10, r11, t3, r12, r13, r14, t4, t5, t6, r0;
      call(read(clip, "$s"), "push", "Manager::attachPalette");
      r5 = get(read(clip, "$s"), "length");
      try {
        if (r4 == null) {
          r3 = get(read(clip, "980Sb"), "5Iq");
          r4 = add(get(read(clip, "980Sb"), "6Iq"), amount(get(read(clip, "980Sb"), "{ M{J")) * amount(get(get(this, "8y=Vq"), "length")));
        }
        r6 = get(get(get(get(this, "=c(oJ"), "(veZ)("), v8_5F), "9");
        r7 = call(get(this, "32"), "18wU*", get(read(clip, "980Sb"), ";i1=H"));
        set(r7, "_x", r3);
        set(r7, "_y", r4);
        t1 = call(this, "}voKA(", v8_5F);
        t2 = get(this, "=c(oJ");
        r8 = call(t2, ")d,]*(", t1);
        r9 = 0;
        r10 = 0;
        r11 = get(r6, "length");
        while (amount(r10) < amount(r11)) {
          turn();
          t3 = r10;
          r10 = +amount(r10) + 1;
          r12 = [t3];
          r13 = [call(r7, "attachMovie", "mc_col", "mc_col_" + toText(r9), r9)];
          set(get(get(r13, 0), "+Da3+"), "text", call(read(clip, "3Wt"), "+_PpF", r9));
          r14 = [this];
          t4 = callValue(function f308(v9_K, v10_2h) {
            let r2, r3, r0;
            call(read(clip, "$s"), "push", "Manager::attachPalette@304");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = function f309() {
                let r2, r0;
                call(read(clip, "$s"), "push", "Manager::attachPalette@304@304");
                r2 = get(read(clip, "$s"), "length");
                try {
                  call(get(v9_K, 0), "09 AB(", v8_5F, get(v10_2h, 0));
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
          }, r14, r12);
          t5 = amount(r9) * amount(add(get(get(r13, 0), "_width"), 1));
          t6 = get(r13, 0);
          call(this, ")73+l", t6, t5, 16, t4);
          set(get(r13, 0), "onRollOver", callValue(function f310(v11_K, v12_J) {
            let r2, r3, r0;
            call(read(clip, "$s"), "push", "Manager::attachPalette@308");
            r2 = get(read(clip, "$s"), "length");
            try {
              r3 = function f311() {
                let r2, r0;
                call(read(clip, "$s"), "push", "Manager::attachPalette@308@308");
                r2 = get(read(clip, "$s"), "length");
                try {
                  call(get(v11_K, 0), "6eU2C(", get(v12_J, 0));
                  call(get(v11_K, 0), "=XCrW", get(v12_J, 0), v8_5F);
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
          }, r14, r13));
          call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(get(r13, 0), "0tJ"), get(r6, get(r12, 0)));
          if (r8 == get(r12, 0)) {
            call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", get(r13, 0), 2, 10, 16777215);
          }
          r9 = +amount(r9) + 1;
        }
        r10 = call(r7, "attachMovie", "mc_name", "mc_name", 999);
        set(get(r10, "+Da3+"), "text", call(r2, "toUpperCase"));
        call(get(this, "8y=Vq"), "push", r7);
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
    set(r1, "]Pqp3", function f312(r2, r3, v13_B) {
      let v14_K, r4, r5, r0;
      call(read(clip, "$s"), "push", "Manager::attachPrev");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(get(this, "32"), "*=_p_", "mc_prev", get(read(clip, "980Sb"), ";i1=H"));
        v14_K = this;
        call(this, ")73+l", r5, r2, r3, function f313() {
          let r2, r0;
          call(read(clip, "$s"), "push", "Manager::attachPrev@253");
          r2 = get(read(clip, "$s"), "length");
          try {
            call(v14_K, "9oIq2(", v13_B);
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
        set(get(this, "(1sy3"), v13_B, r5);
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
    set(r1, "=c(oJ", null);
    set(r1, "(=Kho", null);
    set(r1, "71dPX", null);
    set(r1, "-7PG2", function f314() {
      let r2, r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "Manager::detachInterface");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = 0;
        r4 = get(this, "7ZoIC");
        while (amount(r3) < amount(get(r4, "length"))) {
          turn();
          r5 = get(r4, r3);
          r3 = +amount(r3) + 1;
          call(r5, "removeMovieClip");
        }
        set(this, "7ZoIC", create(read(clip, "Array")));
        call(this, ",-sgH(");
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
    set(r1, ",-sgH(", function f315() {
      let r2, r3, r4, r5, r0;
      call(read(clip, "$s"), "push", "Manager::detachPalettes");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = 0;
        r4 = get(this, "8y=Vq");
        while (amount(r3) < amount(get(r4, "length"))) {
          turn();
          r5 = get(r4, r3);
          r3 = +amount(r3) + 1;
          call(r5, "removeMovieClip");
        }
        set(this, "8y=Vq", create(read(clip, "Array")));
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
    set(r1, ");-", null);
    set(r1, "32", null);
    set(r1, "7-xQi", null);
    set(r1, "0QyZ*", function f316(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "Manager::error");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "* ERROR: " + toText(r2), { "fileName": "Manager.hx", "lineNumber": 550, "className": "Manager", "methodName": "error" });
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
    set(r1, "3J8w1", null);
    set(r1, "6Vp_1(", function f317(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "Manager::gotoStep");
      r3 = get(read(clip, "$s"), "length");
      try {
        set(this, "7-xQi", r2);
        if (get(this, "7-xQi") == get(read(clip, "980Sb"), "]Ukm]")) {
          set(this, "2( fC", call(get(this, "32"), "*=_p_", "mcTop", get(read(clip, "980Sb"), "=]uE2")));
          set(this, ";O6}6", call(get(this, "32"), "*=_p_", "mcBottom", get(read(clip, "980Sb"), "4MvcB")));
          set(this, "2VhU6", 50);
        }
        call(this, ",Mqv4");
        call(this, "87vE7(");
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
    set(r1, "0r 1", function f318() {
      let r2, r3, r4, r5, r6, t1, r7, r8, t2, t3, r0;
      call(read(clip, "$s"), "push", "Manager::hair");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (call(this, "5,2[J(")) {
          r3 = call(get(this, "=c(oJ"), ")d,]*(", 8);
          r4 = get(get(get(get(get(this, "=c(oJ"), "(veZ)("), get(read(clip, "980Sb"), ";dSp3")), "9"), r3);
        } else {
          r3 = call(get(this, "=c(oJ"), ")d,]*(", 13);
          r4 = get(get(get(get(get(this, "=c(oJ"), "(veZ)("), get(read(clip, "980Sb"), ",Djpf")), "9"), r3);
        }
        r5 = 0;
        r6 = add(call(read(clip, "3Wt"), "random", 5), 5);
        while (amount(r5) < amount(r6)) {
          turn();
          t1 = r5;
          r5 = +amount(r5) + 1;
          r7 = t1;
          r8 = call(get(this, "32"), "*=_p_", "fx_hair", get(read(clip, "980Sb"), ")WvcB"));
          set(r8, "_x", add(add(get(read(clip, "980Sb"), "0VY"), 17), amount(call(read(clip, "3Wt"), "random", 5)) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1)));
          set(r8, "_y", amount(get(read(clip, "980Sb"), "1VY")) - 52 + amount(call(read(clip, "3Wt"), "random", 5)) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
          call(r8, "gotoAndPlay", call(read(clip, "3Wt"), "random", 20));
          set(r8, "_xscale", amount(add(call(read(clip, "3Wt"), "random", 70), 10)) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
          set(r8, "_yscale", add(call(read(clip, "3Wt"), "random", 70), 30));
          call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", r8, r4);
          t2 = { "}J": r8, "]": 45 + amount(call(read(clip, "3Wt"), "random", 15)) * 1, "{2": amount(call(read(clip, "3Wt"), "random", 3)) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1) * 1, "}2": (0 - amount(call(read(clip, "3Wt"), "random", 4))) * 1, "}6ejn": true };
          t3 = get(this, "3J8w1");
          call(t3, "push", t2);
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
    set(r1, "+saTU", null);
    set(r1, ")73+l", function f319(v15_J, r2, r3, r4) {
      let v16_K, r5, r0;
      call(read(clip, "$s"), "push", "Manager::initButton");
      r5 = get(read(clip, "$s"), "length");
      try {
        v16_K = this;
        set(v15_J, "_x", r2);
        set(v15_J, "_y", r3);
        set(v15_J, "onRelease", r4);
        set(v15_J, "onRollOver", function f320() {
          let r2, r0;
          call(read(clip, "$s"), "push", "Manager::initButton@275");
          r2 = get(read(clip, "$s"), "length");
          try {
            call(v16_K, "6eU2C(", v15_J);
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
        set(v15_J, "onRollOut", function f321() {
          let r2, r0;
          call(read(clip, "$s"), "push", "Manager::initButton@276");
          r2 = get(read(clip, "$s"), "length");
          try {
            call(v16_K, "9pb=3", v15_J);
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
        set(v15_J, "onDragOut", function f322() {
          let r2, r0;
          call(read(clip, "$s"), "push", "Manager::initButton@277");
          r2 = get(read(clip, "$s"), "length");
          try {
            call(v16_K, "9pb=3", v15_J);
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
        call(v15_J, "stop");
        call(get(this, "7ZoIC"), "push", v15_J);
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
    set(r1, "}} 3,", null);
    set(r1, "7{)ZN", function f323() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "Manager::isFemale");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(this, "=c(oJ"), "{W*FE(") == 1;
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
    set(r1, "5,2[J(", function f324() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "Manager::isMale");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = get(get(this, "=c(oJ"), "{W*FE(") == 0;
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
    set(r1, "[ux2*", null);
    set(r1, "0D 6", function f325() {
      let r2, r3, r4, t1, s0, t2, t3, t4, t5, t6, t7, t8, t9, r0;
      call(read(clip, "$s"), "push", "Manager::main");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (get(get(this, "]=6Rq"), "_name") != null) {
          set(get(this, "]=6Rq"), "_y", add(get(get(this, "]=6Rq"), "_y"), (amount(get(this, "8HJoC(")) - amount(get(get(this, "]=6Rq"), "_y"))) * 0.75));
          if (!(amount(call(read(clip, "Math"), "abs", amount(get(get(this, "]=6Rq"), "_y")) - amount(get(this, "8HJoC(")))) > 0.1)) {
            set(get(this, "]=6Rq"), "_y", get(this, "8HJoC("));
          }
          if (amount(get(get(this, "]=6Rq"), "_alpha")) < 100) {
            set(get(this, "]=6Rq"), "_alpha", amount(get(get(this, "]=6Rq"), "_alpha")) - 4);
            if (!(amount(get(get(this, "]=6Rq"), "_alpha")) > 0)) {
              call(get(this, "]=6Rq"), "removeMovieClip");
            }
          }
        }
        if (amount(get(this, "3lcv (")) > 0) {
          set(this, "3lcv (", +amount(get(this, "3lcv (")) - 1);
          if (!(amount(get(this, "3lcv (")) > 0)) {
            call(get(this, "=zd+="), "play");
          }
        }
        if (get(this, "7-xQi") == get(read(clip, "980Sb"), "]Ukm]")) {
          set(this, "2VhU6", +amount(get(this, "2VhU6")) - 1);
          if (!(amount(get(this, "2VhU6")) > 0)) {
            call(this, "6Vp_1(", get(read(clip, "980Sb"), "1)[74"));
          }
        }
        r3 = 0;
        while (amount(r3) < amount(get(get(this, "3J8w1"), "length"))) {
          turn();
          r4 = get(get(this, "3J8w1"), r3);
          set(r4, "]", +amount(get(r4, "]")) - 1);
          set(get(r4, "}J"), "_x", add(get(get(r4, "}J"), "_x"), get(r4, "{2")));
          set(get(r4, "}J"), "_y", add(get(get(r4, "}J"), "_y"), get(r4, "}2")));
          set(r4, "{2", amount(get(r4, "{2")) * 0.95);
          if (get(r4, "}6ejn")) {
            if (amount(get(r4, "}2")) < 0) {
              set(r4, "}2", add(get(r4, "}2"), 0.2));
            } else {
              set(r4, "}2", add(get(r4, "}2"), 0.05));
            }
          }
          t1 = amount(get(r4, "}2")) > 0;
          s0 = t1;
          if (t1) {
            s0 = !(amount(get(get(r4, "}J"), "_alpha")) < 30);
          }
          if (s0) {
            t2 = !(amount(get(get(r4, "}J"), "_x")) < amount(get(read(clip, "980Sb"), "0VY")) - 5);
            s0 = t2;
            if (t2) {
              t7 = !(amount(get(get(r4, "}J"), "_x")) > amount(add(get(read(clip, "980Sb"), "0VY"), 40)));
              s0 = t7;
              if (t7) {
                t8 = !(amount(get(get(r4, "}J"), "_y")) < amount(get(read(clip, "980Sb"), "1VY")) - 4);
                s0 = t8;
                if (t8) {
                  t9 = !(amount(get(get(r4, "}J"), "_y")) > amount(get(read(clip, "980Sb"), "1VY")));
                  s0 = t9;
                  if (t9) {
                    s0 = call(read(clip, "3Wt"), "random", 2) == 0;
                  }
                }
              }
            }
            if (!s0) {
              t3 = !(amount(get(get(r4, "}J"), "_x")) < amount(get(read(clip, "980Sb"), "0VY")) - 25);
              s0 = t3;
              if (t3) {
                t4 = !(amount(get(get(r4, "}J"), "_x")) > amount(add(get(read(clip, "980Sb"), "0VY"), 60)));
                s0 = t4;
                if (t4) {
                  t5 = !(amount(get(get(r4, "}J"), "_y")) < amount(add(get(read(clip, "980Sb"), "1VY"), 15)));
                  s0 = t5;
                  if (t5) {
                    t6 = !(amount(get(get(r4, "}J"), "_y")) > amount(add(get(read(clip, "980Sb"), "1VY"), 25)));
                    s0 = t6;
                    if (t6) {
                      s0 = call(read(clip, "3Wt"), "random", 4) == 0;
                    }
                  }
                }
              }
            }
            if (s0) {
              set(r4, "]", 1000);
              set(r4, "{2", 0);
              set(r4, "}2", 0);
              if (!(amount(get(get(r4, "}J"), "_y")) < amount(add(get(read(clip, "980Sb"), "1VY"), 15)))) {
                set(get(r4, "}J"), "_alpha", amount(get(get(r4, "}J"), "_alpha")) * 0.5);
              }
              call(get(r4, "}J"), "stop");
              call(get(this, "32"), "+2NA", get(r4, "}J"), get(read(clip, "980Sb"), "4MvcB"));
              call(get(this, "+saTU"), "push", get(r4, "}J"));
              call(get(this, "3J8w1"), "splice", r3, 1);
              r3 = +amount(r3) - 1;
            }
          }
          if (!(amount(get(r4, "]")) > 0)) {
            set(get(r4, "}J"), "_alpha", amount(get(get(r4, "}J"), "_alpha")) - 5);
            if (!(amount(get(get(r4, "}J"), "_alpha")) > 0)) {
              call(get(r4, "}J"), "removeMovieClip");
              call(get(this, "3J8w1"), "splice", r3, 1);
              r3 = +amount(r3) - 1;
            }
          }
          r3 = +amount(r3) + 1;
        }
        while (amount(get(get(this, "+saTU"), "length")) > 200) {
          turn();
          call(get(get(this, "+saTU"), 0), "removeMovieClip");
          call(get(this, "+saTU"), "splice", 0, 1);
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
    set(r1, "7ZoIC", null);
    set(r1, ";O6}6", null);
    set(r1, "=z;p{", null);
    set(r1, "2( fC", null);
    set(r1, "=zd+=", null);
    set(r1, "( )0E(", function f326(r2) {
      let r3, r4, t1, s0, t2, r5, t3, r6, t4, t5, t6, t7, t8, t9, t10, t11, t12, r0;
      call(read(clip, "$s"), "push", "Manager::needPal");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = r2;
        if (r4 == get(read(clip, "980Sb"), "{tBe3")) {
          t12 = call(this, "5,2[J(");
          s0 = t12;
          if (t12) {
            s0 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "7dDG3")) == get(read(clip, "980Sb"), "3Lu*f");
          }
          r5 = s0;
          call(read(clip, "$s"), "pop");
          return r5;
        } else if (r4 == get(read(clip, "980Sb"), "4-Tn3")) {
          t11 = call(this, "5,2[J(");
          s0 = t11;
          if (t11) {
            s0 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "7dDG3")) == get(read(clip, "980Sb"), " [26f");
          }
          r5 = s0;
          call(read(clip, "$s"), "pop");
          return r5;
        } else if (r4 == get(read(clip, "980Sb"), "{C3CA")) {
          t9 = call(this, "7{)ZN");
          s0 = t9;
          if (t9) {
            t10 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "6QQiG(")) == 1;
            s0 = t10;
            if (!t10) {
              s0 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "6QQiG(")) == 4;
            }
          }
          r5 = s0;
          call(read(clip, "$s"), "pop");
          return r5;
        } else if (r4 == get(read(clip, "980Sb"), "]nBpm")) {
          r5 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "7dDG3"));
          t6 = call(this, "5,2[J(");
          s0 = t6;
          if (t6) {
            t7 = !(amount(r5) < amount(add(get(read(clip, "980Sb"), "{SjMc"), 1)));
            s0 = t7;
            if (t7) {
              s0 = !(amount(r5) > amount(get(read(clip, "980Sb"), "}SjMc")));
            }
            if (!s0) {
              t8 = !(amount(r5) < amount(add(get(read(clip, "980Sb"), "-=7lg"), 1)));
              s0 = t8;
              if (t8) {
                s0 = !(amount(r5) > amount(get(read(clip, "980Sb"), "0=7lg")));
              }
            }
          }
          r6 = s0;
          call(read(clip, "$s"), "pop");
          return r6;
        } else if (r4 == get(read(clip, "980Sb"), "3)*TQ")) {
          r5 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "7dDG3"));
          t3 = call(this, "7{)ZN");
          s0 = t3;
          if (t3) {
            t4 = !(amount(r5) < amount(add(get(read(clip, "980Sb"), "0iV_V"), 1)));
            s0 = t4;
            if (t4) {
              s0 = !(amount(r5) > amount(get(read(clip, "980Sb"), "-iV_V")));
            }
            if (!s0) {
              t5 = !(amount(r5) < amount(add(get(read(clip, "980Sb"), "2 ho0("), 1)));
              s0 = t5;
              if (t5) {
                s0 = !(amount(r5) > amount(get(read(clip, "980Sb"), "3 ho0(")));
              }
            }
          }
          r6 = s0;
          call(read(clip, "$s"), "pop");
          return r6;
        } else if (r4 == get(read(clip, "980Sb"), "]gTQj")) {
          t1 = call(this, "5,2[J(");
          s0 = t1;
          if (t1) {
            s0 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "{wWaG(")) == 2;
          }
          if (!s0) {
            t2 = call(this, "7{)ZN");
            s0 = t2;
            if (t2) {
              s0 = call(get(this, "=c(oJ"), ")d,]*(", get(read(clip, "980Sb"), "{wWaG(")) == 1;
            }
          }
          r5 = s0;
          call(read(clip, "$s"), "pop");
          return r5;
        } else {
          call(this, "0QyZ*", "unknown pal: " + toText(r2));
          call(read(clip, "$s"), "pop");
          return false;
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
    set(r1, "-CMP2", null);
    set(r1, "9]dzy", function f327(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Manager::nextSkin");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(this, "=c(oJ"), ")d,]*(", r2);
        if (amount(r4) < amount(get(get(get(read(clip, "980Sb"), "3qk"), get(get(this, "=c(oJ"), "{W*FE(")), r2)) - 1) {
          call(this, "95Fp-", r2);
          r4 = +amount(r4) + 1;
          call(get(this, "=c(oJ"), "]zzH6", r2, r4);
          call(this, "87vE7(");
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
    set(r1, ";_;cA", function f328() {
      let r2, r0;
      call(read(clip, "$s"), "push", "Manager::onChangeDir");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(this, ");-", +amount(get(this, ");-")) + 1);
        if (amount(get(this, ");-")) > 3) {
          set(this, ");-", 0);
        }
        call(get(this, "=c(oJ"), "8g}n7", get(this, ");-"));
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
    set(r1, "7dK]g", function f329(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "Manager::onError");
      r3 = get(read(clip, "$s"), "length");
      try {
        call(this, "0QyZ*", r2);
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
    set(r1, "+SK-C(", function f330() {
      let r2, r0;
      call(read(clip, "$s"), "push", "Manager::onLoad");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(get(this, "=c(oJ"), "3U*}=(", null);
        call(get(this, "=c(oJ"), "5FY ;(");
        call(get(this, "=c(oJ"), "8g}n7", get(this, ");-"));
        set(this, "[ux2*", call(get(get(this, "=c(oJ"), "=S7A"), "join", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt")));
        if (get(this, "}} 3,") != null) {
          call(get(this, "=c(oJ"), "3U*}=(", get(this, "}} 3,"));
        }
        call(this, "87vE7(");
        call(this, "6Vp_1(", get(read(clip, "980Sb"), "]Ukm]"));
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
    set(r1, "]k)wC", function f331() {
      let r2, r0;
      call(read(clip, "$s"), "push", "Manager::onNextStep");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (amount(get(this, "3lcv (")) > 0) {
          set(this, "3lcv (", 1);
        }
        set(this, "7-xQi", +amount(get(this, "7-xQi")) + 1);
        call(this, "6Vp_1(", get(this, "7-xQi"));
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
    set(r1, "9pb=3", function f332(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "Manager::onOut");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (!(amount(get(r2, "_currentframe")) > 2)) {
          call(r2, "gotoAndStop", 1);
          if (get(get(this, "]=6Rq"), "_alpha") == 100) {
            set(get(this, "]=6Rq"), "_alpha", 99);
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
    set(r1, "6eU2C(", function f333(r2) {
      let r3, r0;
      call(read(clip, "$s"), "push", "Manager::onOver");
      r3 = get(read(clip, "$s"), "length");
      try {
        if (!(amount(get(r2, "_currentframe")) > 2)) {
          call(r2, "gotoAndStop", 2);
          set(get(r2, "+Da3+"), "text", get(r2, "0*3+1"));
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
    set(r1, "=XCrW", function f334(r2, r3) {
      let r4, r0;
      call(read(clip, "$s"), "push", "Manager::onPalOver");
      r4 = get(read(clip, "$s"), "length");
      try {
        set(this, "8HJoC(", get(get(read(clip, "980Sb"), ")dt7-("), r3));
        if (get(get(this, "]=6Rq"), "_name") == null) {
          set(this, "]=6Rq", call(get(this, "32"), "*=_p_", "mc_palHelp", get(read(clip, "980Sb"), ";i1=H")));
          set(get(this, "]=6Rq"), "_x", 100);
          set(get(this, "]=6Rq"), "_y", get(this, "8HJoC("));
        }
        set(get(this, "]=6Rq"), "_alpha", 100);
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
    set(r1, "09 AB(", function f335(r2, r3) {
      let r4, r5, r0;
      call(read(clip, "$s"), "push", "Manager::onPickColor");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(this, "}voKA(", r2);
        call(get(this, "=c(oJ"), "]zzH6", r5, r3);
        call(this, "87vE7(");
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
    set(r1, " HtyM", function f336() {
      let r2, r0;
      call(read(clip, "$s"), "push", "Manager::onPrevStep");
      r2 = get(read(clip, "$s"), "length");
      try {
        set(this, "7-xQi", +amount(get(this, "7-xQi")) - 1);
        call(this, "6Vp_1(", get(this, "7-xQi"));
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
    set(r1, "[iXMz", function f337() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "Manager::onSexFemale");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (call(this, "5,2[J(")) {
          call(get(this, "(=Kho"), "gotoAndStop", 3);
          call(get(this, "71dPX"), "gotoAndStop", 1);
          call(this, "[ehp5", add(get(read(clip, "980Sb"), "0VY"), 15), amount(get(read(clip, "980Sb"), "1VY")) - 15);
          r3 = call(get(get(this, "=c(oJ"), "=S7A"), "join", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt"));
          call(get(this, "=c(oJ"), "3U*}=(", get(this, "[ux2*"));
          set(this, "[ux2*", r3);
          call(get(this, "=c(oJ"), ";Gx{r", 1);
          call(get(this, "=c(oJ"), "8g}n7", get(this, ");-"));
          call(this, "87vE7(");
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
    set(r1, "*x9[C(", function f338() {
      let r2, r3, r0;
      call(read(clip, "$s"), "push", "Manager::onSexMale");
      r2 = get(read(clip, "$s"), "length");
      try {
        if (call(this, "7{)ZN")) {
          call(get(this, "(=Kho"), "gotoAndStop", 1);
          call(get(this, "71dPX"), "gotoAndStop", 3);
          call(this, "[ehp5", add(get(read(clip, "980Sb"), "0VY"), 15), amount(get(read(clip, "980Sb"), "1VY")) - 15);
          r3 = call(get(get(this, "=c(oJ"), "=S7A"), "join", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt"));
          call(get(this, "=c(oJ"), "3U*}=(", get(this, "[ux2*"));
          set(this, "[ux2*", r3);
          call(get(this, "=c(oJ"), ";Gx{r", 0);
          call(get(this, "=c(oJ"), "8g}n7", get(this, ");-"));
          call(this, "87vE7(");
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
    set(r1, "8y5hj", function f339() {
      let r2, r3, r4, t1, t2, s0, r5, r0;
      call(read(clip, "$s"), "push", "Manager::onValidate");
      r2 = get(read(clip, "$s"), "length");
      try {
        r3 = 0;
        r4 = get(this, "+saTU");
        while (amount(r3) < amount(get(r4, "length"))) {
          turn();
          r5 = get(r4, r3);
          r3 = +amount(r3) + 1;
          call(r5, "removeMovieClip");
        }
        set(this, "+saTU", create(read(clip, "Array")));
        r3 = 0;
        r4 = get(this, "3J8w1");
        while (amount(r3) < amount(get(r4, "length"))) {
          turn();
          r5 = get(r4, r3);
          r3 = +amount(r3) + 1;
          call(get(r5, "}J"), "removeMovieClip");
        }
        set(this, "3J8w1", create(read(clip, "Array")));
        call(get(this, "=c(oJ"), "8g}n7", 0);
        t1 = call(get(get(this, "=c(oJ"), "=S7A"), "join", get(get(get(read(clip, "9K"), "53kZ-("), "0rYyA"), "4tt"));
        t2 = read(clip, "4rH6a");
        r3 = call(t2, ";Bkn9", t1);
        if (call(this, "7{)ZN")) {
          s0 = 1;
        } else {
          s0 = 0;
        }
        r4 = s0;
        r5 = create(get(read(clip, "[8X6+"), "LoadVars"));
        call(r5, "send", "javascript:js.XmlHttp.get('" + toText(get(read(clip, "980Sb"), "=g-B7")) + "?gfx=" + toText(r3) + ";gender=" + toText(r4) + "')", "");
        call(get(this, "=c(oJ"), "8g}n7", get(this, ");-"));
        call(this, "-7PG2");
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
    set(r1, "]=6Rq", null);
    set(r1, "8HJoC(", null);
    set(r1, "8y=Vq", null);
    set(r1, "}voKA(", function f340(r2) {
      let r3, r5, r4, r0;
      call(read(clip, "$s"), "push", "Manager::paletteIdToSkinId");
      r3 = get(read(clip, "$s"), "length");
      try {
        r5 = r2;
        if (r5 == get(read(clip, "980Sb"), "3KEoC")) {
          r4 = 5;
        } else if (r5 == get(read(clip, "980Sb"), "(zkx9(")) {
          r4 = 6;
        } else if (r5 == get(read(clip, "980Sb"), ")OTh3")) {
          r4 = 7;
        } else if (r5 == get(read(clip, "980Sb"), ";dSp3")) {
          r4 = 8;
        } else if (r5 == get(read(clip, "980Sb"), "4-Tn3")) {
          r4 = 10;
        } else if (r5 == get(read(clip, "980Sb"), "{tBe3")) {
          r4 = 9;
        } else if (r5 == get(read(clip, "980Sb"), "]nBpm")) {
          r4 = 15;
        } else if (r5 == get(read(clip, "980Sb"), "1E{n4")) {
          r4 = 11;
        } else if (r5 == get(read(clip, "980Sb"), ",Djpf")) {
          r4 = 13;
        } else if (r5 == get(read(clip, "980Sb"), "{C3CA")) {
          r4 = 14;
        } else if (r5 == get(read(clip, "980Sb"), "]Vixf")) {
          r4 = 12;
        } else if (r5 == get(read(clip, "980Sb"), "3)*TQ")) {
          r4 = 16;
        } else if (r5 == get(read(clip, "980Sb"), "]gTQj")) {
          r4 = 17;
        } else {
          call(this, "0QyZ*", "invalid pid (pid=" + toText(r2) + ")");
          call(read(clip, "$s"), "pop");
          return null;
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
    set(r1, "(1sy3", null);
    set(r1, "9oIq2(", function f341(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Manager::prevSkin");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(this, "=c(oJ"), ")d,]*(", r2);
        if (amount(r4) > 0) {
          call(this, "95Fp-", r2);
          r4 = +amount(r4) - 1;
          call(get(this, "=c(oJ"), "]zzH6", r2, r4);
          call(this, "87vE7(");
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
    set(r1, "-iB=", null);
    set(r1, "[ehp5", function f342(r2, r3) {
      let r4, r5, r6, t1, t2, r7, t3, t4, r0;
      call(read(clip, "$s"), "push", "Manager::shine");
      r4 = get(read(clip, "$s"), "length");
      try {
        r5 = call(get(this, "32"), "*=_p_", "fx_flash", get(read(clip, "980Sb"), ")WvcB"));
        set(r5, "_x", r2);
        set(r5, "_y", r3);
        r6 = add(call(read(clip, "3Wt"), "random", 30), 70);
        set(r5, "_xscale", amount(r6) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
        set(r5, "_yscale", amount(r6) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
        t1 = { "}J": r5, "]": 10, "{2": 0 - 1.5, "}2": 0.2 * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1), "}6ejn": false };
        t2 = get(this, "3J8w1");
        call(t2, "push", t1);
        r5 = call(get(this, "32"), "*=_p_", "fx_flash", get(read(clip, "980Sb"), ")WvcB"));
        set(r5, "_x", r2);
        set(r5, "_y", r3);
        r7 = add(call(read(clip, "3Wt"), "random", 30), 70);
        set(r5, "_xscale", amount(r7) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
        set(r5, "_yscale", amount(r7) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
        t3 = { "}J": r5, "]": 10, "{2": 1.5, "}2": 0.2 * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1), "}6ejn": false };
        t4 = get(this, "3J8w1");
        call(t4, "push", t3);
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
    set(r1, "95Fp-", function f343(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Manager::shinePart");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = r2;
        if (r4 == get(read(clip, "980Sb"), "6QQiG(")) {
          call(this, "0r 1");
        } else if (r4 == get(read(clip, "980Sb"), "7dDG3")) {
          call(this, "[ehp5", add(get(read(clip, "980Sb"), "0VY"), 17), amount(get(read(clip, "980Sb"), "1VY")) - 15);
        } else if (r4 == get(read(clip, "980Sb"), "{wWaG(")) {
          call(this, "[ehp5", add(get(read(clip, "980Sb"), "0VY"), 17), add(get(read(clip, "980Sb"), "1VY"), 7));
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
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f344() {
      let r2, r0;
      call(read(clip, "$s"), "push", "Manager::update");
      r2 = get(read(clip, "$s"), "length");
      try {
        call(get(this, "=c(oJ"), "87vE7(");
        if (get(this, "7-xQi") == get(read(clip, "980Sb"), "9wew]")) {
          call(this, "4KO,z", get(read(clip, "980Sb"), "6QQiG("));
          call(this, "4KO,z", get(read(clip, "980Sb"), "7dDG3"));
          call(this, "4KO,z", get(read(clip, "980Sb"), "{wWaG("));
        }
        if (get(this, "7-xQi") == get(read(clip, "980Sb"), "9wew]")) {
          call(this, ",-sgH(");
          if (call(this, "5,2[J(")) {
            call(this, "{zDJM", "coiffure", get(read(clip, "980Sb"), ";dSp3"));
            call(this, "{zDJM", "peau", get(read(clip, "980Sb"), "3KEoC"));
            call(this, "{zDJM", "haut", get(read(clip, "980Sb"), "(zkx9("));
            call(this, "{zDJM", "pantalon", get(read(clip, "980Sb"), ")OTh3"));
          } else {
            call(this, "{zDJM", "coiffure", get(read(clip, "980Sb"), ",Djpf"));
            call(this, "{zDJM", "peau", get(read(clip, "980Sb"), "3KEoC"));
            call(this, "{zDJM", "haut", get(read(clip, "980Sb"), "1E{n4"));
            call(this, "{zDJM", "bas", get(read(clip, "980Sb"), "]Vixf"));
          }
          if (call(this, "( )0E(", get(read(clip, "980Sb"), "4-Tn3"))) {
            call(this, "{zDJM", "blouson", get(read(clip, "980Sb"), "4-Tn3"));
          }
          if (call(this, "( )0E(", get(read(clip, "980Sb"), "{tBe3"))) {
            call(this, "{zDJM", "veste", get(read(clip, "980Sb"), "{tBe3"));
          }
          if (call(this, "( )0E(", get(read(clip, "980Sb"), "{C3CA"))) {
            call(this, "{zDJM", "accessoire", get(read(clip, "980Sb"), "{C3CA"));
          }
          if (call(this, "( )0E(", get(read(clip, "980Sb"), "]nBpm"))) {
            call(this, "{zDJM", "motif", get(read(clip, "980Sb"), "]nBpm"));
          }
          if (call(this, "( )0E(", get(read(clip, "980Sb"), "3)*TQ"))) {
            call(this, "{zDJM", "motif", get(read(clip, "980Sb"), "3)*TQ"));
          }
          if (call(this, "( )0E(", get(read(clip, "980Sb"), "]gTQj"))) {
            call(this, "{zDJM", "rayure", get(read(clip, "980Sb"), "]gTQj"));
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
    set(r1, "4KO,z", function f345(r2) {
      let r3, r4, r0;
      call(read(clip, "$s"), "push", "Manager::updateButtons");
      r3 = get(read(clip, "$s"), "length");
      try {
        r4 = call(get(this, "=c(oJ"), ")d,]*(", r2);
        if (amount(r4) > 0) {
          set(get(get(this, "(1sy3"), r2), "_alpha", 100);
        } else {
          set(get(get(this, "(1sy3"), r2), "_alpha", 40);
        }
        if (amount(r4) < amount(get(get(get(read(clip, "980Sb"), "3qk"), get(get(this, "=c(oJ"), "{W*FE(")), r2)) - 1) {
          set(get(get(this, "-CMP2"), r2), "_alpha", 100);
        } else {
          set(get(get(this, "-CMP2"), r2), "_alpha", 40);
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
    set(r1, "3lcv (", null);
    r0 = function f346() {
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
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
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
      set(read(clip, "Math"), "isFinite", function f347(r2) {
        let r3, r4, r0;
        call(read(clip, "$s"), "push", "@Main::updateButtons");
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
      set(read(clip, "Math"), "isNaN", function f348(r2) {
        let r3, r4, r0;
        call(read(clip, "$s"), "push", "@Main::updateButtons");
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
      set(read(clip, "[8X6+"), "LoadVars", get(read(clip, "_global"), "LoadVars"));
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
      set(get(read(clip, "9K"), "+7U K"), "}Sgx4", 0);
      set(read(clip, "980Sb"), "0VY", 110);
      set(read(clip, "980Sb"), "1VY", 70);
      set(read(clip, "980Sb"), "5Iq", 250);
      set(read(clip, "980Sb"), "6Iq", 13);
      set(read(clip, "980Sb"), "{ M{J", 38);
      set(read(clip, "980Sb"), "-Ja6 (", 0);
      t26 = read(clip, "980Sb");
      t27 = get(read(clip, "980Sb"), "-Ja6 (");
      set(read(clip, "980Sb"), "-Ja6 (", +amount(get(read(clip, "980Sb"), "-Ja6 (")) + 1);
      set(t26, ")Y{WM", t27);
      t28 = read(clip, "980Sb");
      t29 = get(read(clip, "980Sb"), "-Ja6 (");
      set(read(clip, "980Sb"), "-Ja6 (", +amount(get(read(clip, "980Sb"), "-Ja6 (")) + 1);
      set(t28, "]Ukm]", t29);
      t30 = read(clip, "980Sb");
      t31 = get(read(clip, "980Sb"), "-Ja6 (");
      set(read(clip, "980Sb"), "-Ja6 (", +amount(get(read(clip, "980Sb"), "-Ja6 (")) + 1);
      set(t30, "1)[74", t31);
      t32 = read(clip, "980Sb");
      t33 = get(read(clip, "980Sb"), "-Ja6 (");
      set(read(clip, "980Sb"), "-Ja6 (", +amount(get(read(clip, "980Sb"), "-Ja6 (")) + 1);
      set(t32, "9wew]", t33);
      t34 = read(clip, "980Sb");
      t35 = get(read(clip, "980Sb"), "-Ja6 (");
      set(read(clip, "980Sb"), "-Ja6 (", +amount(get(read(clip, "980Sb"), "-Ja6 (")) + 1);
      set(t34, "1x(KM", t35);
      set(read(clip, "980Sb"), "6QQiG(", 4);
      set(read(clip, "980Sb"), "7dDG3", 2);
      set(read(clip, "980Sb"), "{wWaG(", 3);
      set(read(clip, "980Sb"), "3KEoC", 0);
      set(read(clip, "980Sb"), "(zkx9(", 1);
      set(read(clip, "980Sb"), ")OTh3", 2);
      set(read(clip, "980Sb"), ";dSp3", 3);
      set(read(clip, "980Sb"), "{tBe3", 4);
      set(read(clip, "980Sb"), "4-Tn3", 5);
      set(read(clip, "980Sb"), "1E{n4", 6);
      set(read(clip, "980Sb"), "]Vixf", 7);
      set(read(clip, "980Sb"), ",Djpf", 8);
      set(read(clip, "980Sb"), "{C3CA", 9);
      set(read(clip, "980Sb"), "]nBpm", 10);
      set(read(clip, "980Sb"), "3)*TQ", 11);
      set(read(clip, "980Sb"), "]gTQj", 12);
      set(read(clip, "980Sb"), ")dt7-(", [amount(get(read(clip, "980Sb"), "1VY")) - 27, amount(get(read(clip, "980Sb"), "1VY")) - 13, add(get(read(clip, "980Sb"), "1VY"), 4), amount(get(read(clip, "980Sb"), "1VY")) - 32, amount(get(read(clip, "980Sb"), "1VY")) - 13, amount(get(read(clip, "980Sb"), "1VY")) - 13, amount(get(read(clip, "980Sb"), "1VY")) - 13, add(get(read(clip, "980Sb"), "1VY"), 4), amount(get(read(clip, "980Sb"), "1VY")) - 32, amount(get(read(clip, "980Sb"), "1VY")) - 32, amount(get(read(clip, "980Sb"), "1VY")) - 17, amount(get(read(clip, "980Sb"), "1VY")) - 17, add(get(read(clip, "980Sb"), "1VY"), 4)]);
      set(read(clip, "980Sb"), "{SjMc", 0);
      set(read(clip, "980Sb"), "}SjMc", 4);
      set(read(clip, "980Sb"), "-=7lg", 5);
      set(read(clip, "980Sb"), "0=7lg", 8);
      set(read(clip, "980Sb"), " [26f", 9);
      set(read(clip, "980Sb"), "3Lu*f", 10);
      set(read(clip, "980Sb"), "0iV_V", 0);
      set(read(clip, "980Sb"), "-iV_V", 3);
      set(read(clip, "980Sb"), "2 ho0(", 4);
      set(read(clip, "980Sb"), "3 ho0(", 7);
      set(read(clip, "980Sb"), "9]v+a", 0);
      t36 = read(clip, "980Sb");
      t37 = get(read(clip, "980Sb"), "9]v+a");
      set(read(clip, "980Sb"), "9]v+a", +amount(get(read(clip, "980Sb"), "9]v+a")) + 1);
      set(t36, "4MvcB", t37);
      t38 = read(clip, "980Sb");
      t39 = get(read(clip, "980Sb"), "9]v+a");
      set(read(clip, "980Sb"), "9]v+a", +amount(get(read(clip, "980Sb"), "9]v+a")) + 1);
      set(t38, ";i1=H", t39);
      t40 = read(clip, "980Sb");
      t41 = get(read(clip, "980Sb"), "9]v+a");
      set(read(clip, "980Sb"), "9]v+a", +amount(get(read(clip, "980Sb"), "9]v+a")) + 1);
      set(t40, ")WvcB", t41);
      t42 = read(clip, "980Sb");
      t43 = get(read(clip, "980Sb"), "9]v+a");
      set(read(clip, "980Sb"), "9]v+a", +amount(get(read(clip, "980Sb"), "9]v+a")) + 1);
      set(t42, "=]uE2", t43);
      t44 = read(clip, "980Sb");
      t45 = get(read(clip, "980Sb"), "9]v+a");
      set(read(clip, "980Sb"), "9]v+a", +amount(get(read(clip, "980Sb"), "9]v+a")) + 1);
      set(t44, ",cvxD(", t45);
      set(read(clip, "980Sb"), "=g-B7", null);
      set(read(clip, "980Sb"), "3qk", [[null, null, 11, 3, 18], [null, null, 8, 4, 9]]);
      set(read(clip, ";T2LY"), "}-B2", call(read(clip, "7]AJ"), "0D 6"));
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];
