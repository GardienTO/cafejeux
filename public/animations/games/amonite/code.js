// Généré depuis amonite.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callValue, caught, create, get, implement, namesOf, read, remove, set, toText, turn, typeOf, write,
}) => [
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21;
    write(clip, ")PVyX", function f2() {
      return call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", this, "-g");
    });
    r1 = create(read(clip, "Object"));
    write(clip, "[8X6+", r1);
    r2 = get(read(clip, "_global"), "flash");
    t1 = namesOf(r2);
    s0 = t1;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t2 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t2, "}ZF-m", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "display");
    t3 = namesOf(r2);
    s0 = t3;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t4 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t4, "_MovieClip", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "_MovieClip");
    t5 = namesOf(r2);
    s0 = t5;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f3() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "18wU*", function f4() {
      return create(get(read(clip, "_global"), "Object"));
    });
    set(r0, "5sgUD(", function f5(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f6(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f7(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f8(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f9(r2) {
      let r4, t1, s0, r0, r3;
      if (r2 != null) {
        r4 = create(read(clip, "Array"));
        t1 = namesOf(r2);
        s0 = t1;
        while ((r0 = s0.pop()) !== null) {
          turn();
          call(r4, "push", r0);
        }
        r3 = r4;
        r4 = 0;
        while (amount(r4) < amount(get(r3, "length"))) {
          turn();
          if (call(get(r3, "hasOwnProperty"), "call", r2, get(r3, r4))) {
            r4 = +amount(r4) + 1;
          } else {
            call(r3, "splice", r4, 1);
          }
        }
        return r3;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, ")otIJ", function f10(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, ";VOZn", function f11(r2, r3) {
      let t1, s0, t2, t3;
      if (r2 != r3) {
        t1 = !call(read(clip, "96nT}"), ")otIJ", r2);
        s0 = t1;
        if (!t1) {
          s0 = !call(read(clip, "96nT}"), ")otIJ", r3);
        }
        if (s0) {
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
          return s0;
        }
      } else {
        return true;
      }
    });
    set(r0, "+WZ;m", function f12(r2) {
      let r3, s0;
      r3 = typeOf(r2);
      s0 = r3 == "string";
      if (r3 != "string") {
        s0 = r3 == "object";
        if (r3 == "object") {
          s0 = !get(r2, "__enum__");
        }
        if (!s0) {
          s0 = r3 == "function";
          if (r3 == "function") {
            s0 = get(r2, "__name__") != null;
          }
        }
      }
      return s0;
    });
    set(r0, "7t4B (", function f13(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f14(r2) {
      let r3, r4, r5, t1, t2;
      r3 = call(read(clip, "96nT}"), "18wU*");
      r4 = call(call(read(clip, "96nT}"), "6cXX(", r2), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        t1 = call(read(clip, "96nT}"), "+Da3+", r2, r5);
        t2 = read(clip, "96nT}");
        call(t2, ")BnwT", r3, r5, t1);
      }
      return r3;
    });
    set(r0, "+okqK(", function f15(v1) {
      return function f16() {
        return callValue(v1, argumentsOf(arguments, f16));
      };
    });
    r1 = create(read(clip, "Object"));
    write(clip, "9K", r1);
    r2 = get(read(clip, "_global"), "9K");
    t6 = namesOf(r2);
    s0 = t6;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t7 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t7, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
    t8 = namesOf(r2);
    s0 = t8;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t9 = namesOf(r2);
    s0 = t9;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t10 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t10, "text", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "text");
    t11 = namesOf(r2);
    s0 = t11;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f17() {
      set(this, ")", "");
    };
    write(clip, "[vXe-", r0);
    set(r0, "__name__", ["[vXe-"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f18(r2) {
      set(this, ")", add(get(this, ")"), r2));
    });
    set(r1, "5b)fM", function f19(r2) {
      set(this, ")", add(get(this, ")"), call(read(clip, "String"), "fromCharCode", r2)));
    });
    set(r1, "]}gvR", function f20(r2, r3, r4) {
      set(this, ")", add(get(this, ")"), call(r2, "substr", r3, r4)));
    });
    set(r1, ")", null);
    set(r1, "toString", function f21() {
      return get(this, ")");
    });
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["Init", "Move"]);
    set(r0, "-5;Q", function f22(r2) {
      let t1;
      t1 = ["-5;Q", 0, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "-Y=U", function f23(r2, r3, r4, r5) {
      let t1;
      t1 = ["-Y=U", 1, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = create(read(clip, "Object"));
    write(clip, "[sx1E", r0);
    set(r0, "__ename__", ["[sx1E"]);
    set(r0, "__constructs__", ["North", "South", "NorthWest", "NorthEast", "SouthWest", "SouthEast"]);
    t12 = [";kE I", 0];
    set(t12, "__enum__", r0);
    set(t12, "toString", read(clip, ")PVyX"));
    set(r0, ";kE I", t12);
    t13 = ["-iJBF(", 3];
    set(t13, "__enum__", r0);
    set(t13, "toString", read(clip, ")PVyX"));
    set(r0, "-iJBF(", t13);
    t14 = ["3cNTF(", 2];
    set(t14, "__enum__", r0);
    set(t14, "toString", read(clip, ")PVyX"));
    set(r0, "3cNTF(", t14);
    t15 = ["]S}HL", 1];
    set(t15, "__enum__", r0);
    set(t15, "toString", read(clip, ")PVyX"));
    set(r0, "]S}HL", t15);
    t16 = ["5X+AM", 5];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "5X+AM", t16);
    t17 = ["1a (M", 4];
    set(t17, "__enum__", r0);
    set(t17, "toString", read(clip, ")PVyX"));
    set(r0, "1a (M", t17);
    r0 = function f24() {
    };
    write(clip, "=(,aA", r0);
    set(r0, "__name__", ["=(,aA"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    t18 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t18, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t19 = namesOf(r2);
    s0 = t19;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f25(r2, r3, r4) {
      set(this, "((", r4);
      set(this, ")(", r3);
      set(this, "+-(0", r2);
      call(this, "}ZF-m");
    };
    write(clip, "+V+K", r0);
    set(r0, "__name__", ["+V+K"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*;rQB(", function f26(r2) {
      set(this, "8sd[6", create(read(clip, "+Og(M"), get(this, "+-(0"), this, r2));
    });
    set(r1, "02Hl(", function f27(r2) {
      let r3, r4, r5, r6;
      r3 = call(this, "9+=-a", r2);
      r4 = 0;
      r5 = call(r3, "iterator");
      while (call(r5, "1ll a")) {
        turn();
        r6 = call(r5, "7Y-7");
        if (get(r6, "8sd[6") != null) {
          r4 = +amount(r4) + 1;
        }
      }
      return r4;
    });
    set(r1, "}ZF-m", function f28() {
      if (get(this, "}J") == null) {
        set(this, "}J", call(get(get(this, "+-(0"), "-EvF,("), "*=_p_", "hexa", 1));
      }
      set(get(this, "}J"), "_x", amount(get(this, "((")) * 37.5 + 50);
      set(get(this, "}J"), "_y", amount(get(this, ")(")) * 43 - amount(get(this, "((")) * 21.5 + amount(get(read(clip, "=(,aA"), "243;O")) * 21.5 + 8);
      call(get(this, "}J"), "stop");
    });
    set(r1, "+-(0", null);
    set(r1, "9+=-a", function f29(r2) {
      let t1, s0, t2, r3, r4, r5;
      t1 = r2 == get(read(clip, "[sx1E"), "-iJBF(");
      s0 = t1;
      if (!t1) {
        s0 = r2 == get(read(clip, "[sx1E"), "1a (M");
      }
      if (s0) {
        return get(get(get(this, "+-(0"), ";AH0"), get(this, ")("));
      } else {
        t2 = r2 == get(read(clip, "[sx1E"), ";kE I");
        s0 = t2;
        if (!t2) {
          s0 = r2 == get(read(clip, "[sx1E"), "]S}HL");
        }
        if (s0) {
          r3 = create(read(clip, "Array"));
          r4 = call(get(get(this, "+-(0"), ";AH0"), "iterator");
          while (call(r4, "1ll a")) {
            turn();
            r5 = call(r4, "7Y-7");
            if (get(r5, get(this, "((")) != null) {
              call(r3, "push", get(r5, get(this, "((")));
            }
          }
          return r3;
        } else {
          r3 = create(read(clip, "Array"));
          r4 = 0;
          r5 = null;
          for (;;) {
            turn();
            r5 = get(get(get(get(this, "+-(0"), ";AH0"), add(get(this, ")("), r4)), add(get(this, "(("), r4));
            if (r5 != null) {
              call(r3, "push", r5);
            }
            r4 = +amount(r4) + 1;
            if (r5 == null) {
              r4 = -1;
              for (;;) {
                turn();
                r5 = get(get(get(get(this, "+-(0"), ";AH0"), add(get(this, ")("), r4)), add(get(this, "(("), r4));
                if (r5 != null) {
                  call(r3, "push", r5);
                }
                r4 = +amount(r4) - 1;
                if (r5 == null) {
                  return r3;
                }
              }
            }
          }
        }
      }
    });
    set(r1, ";igML", function f30(r2, r3, r4) {
      let r6, s0, r5, t1, t2;
      if (r3 == null) {
        r3 = 1;
      }
      r6 = r2;
      if (r6 == get(read(clip, "[sx1E"), "-iJBF(")) {
        s0 = get(get(get(get(this, "+-(0"), ";AH0"), get(this, ")(")), add(get(this, "(("), 1));
      } else if (r6 == get(read(clip, "[sx1E"), "1a (M")) {
        s0 = get(get(get(get(this, "+-(0"), ";AH0"), get(this, ")(")), amount(get(this, "((")) - 1);
      } else if (r6 == get(read(clip, "[sx1E"), ";kE I")) {
        s0 = get(get(get(get(this, "+-(0"), ";AH0"), amount(get(this, ")(")) - 1), get(this, "(("));
      } else if (r6 == get(read(clip, "[sx1E"), "]S}HL")) {
        s0 = get(get(get(get(this, "+-(0"), ";AH0"), add(get(this, ")("), 1)), get(this, "(("));
      } else if (r6 == get(read(clip, "[sx1E"), "3cNTF(")) {
        s0 = get(get(get(get(this, "+-(0"), ";AH0"), amount(get(this, ")(")) - 1), amount(get(this, "((")) - 1);
      } else if (r6 == get(read(clip, "[sx1E"), "5X+AM")) {
        s0 = get(get(get(get(this, "+-(0"), ";AH0"), add(get(this, ")("), 1)), add(get(this, "(("), 1));
      } else {
        s0 = null;
      }
      r5 = s0;
      if (r5 != null) {
        if (r3 != 1) {
          s0 = r4 != null;
          if (r4 != null) {
            t2 = get(r5, "8sd[6") != null;
            s0 = t2;
            if (t2) {
              s0 = get(get(r5, "8sd[6"), "{9,B") != r4;
            }
          }
          if (s0) {
            return null;
          } else {
            return call(r5, ";igML", r2, amount(r3) - 1, r4);
          }
        } else {
          s0 = r4 != null;
          if (r4 != null) {
            t1 = get(r5, "8sd[6") != null;
            s0 = t1;
            if (t1) {
              s0 = get(get(r5, "8sd[6"), "{9,B") == r4;
            }
          }
          if (s0) {
            return null;
          } else {
            return r5;
          }
        }
      } else {
        return null;
      }
    });
    set(r1, "}J", null);
    set(r1, "8sd[6", null);
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = function f31(r2) {
      let v2_K;
      v2_K = this;
      set(this, "*B", call(read(clip, "_global"), "setInterval", function f32() {
        call(v2_K, ";LI");
      }, r2));
    };
    set(read(clip, " D(1"), "{-kxL", r0);
    set(r0, "__name__", [" D(1", "{-kxL"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "+TOS,(", function f33(v3, v4_5U4B) {
      return function f34() {
        let v5;
        v5 = create(get(read(clip, " D(1"), "{-kxL"), v4_5U4B);
        set(v5, ";LI", function f35() {
          call(v5, "stop");
          callValue(v3);
        });
      };
    });
    set(r0, "0{lc4", function f36(r2, r3) {
      let s1;
      call(get(get(read(clip, " D(1"), "{-kxL"), "-_d +"), "push", r2);
      if (r3 == null) {
        s1 = 0;
      } else {
        s1 = r3;
      }
      callValue(call(get(read(clip, " D(1"), "{-kxL"), "+TOS,(", function f37() {
        callValue(call(get(get(read(clip, " D(1"), "{-kxL"), "-_d +"), "shift"));
      }, s1));
    });
    set(r0, "7MX}5", function f38() {
      return amount(call(get(read(clip, "[8X6+"), "1ni"), "6{1o=(")) / 1000;
    });
    set(r1, "*B", null);
    set(r1, ";LI", function f39() {
    });
    set(r1, "stop", function f40() {
      if (get(this, "*B") != null) {
        call(read(clip, "_global"), "clearInterval", get(this, "*B"));
        set(this, "*B", null);
      } else {
        return undefined;
      }
    });
    r0 = function f41(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f42() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f43() {
      let t1;
      t1 = get(this, "9]A");
      set(this, "9]A", +amount(get(this, "9]A")) + 1);
      return t1;
    });
    r0 = function f44() {
      set(this, "length", 0);
    };
    write(clip, "0d2T", r0);
    set(r0, "__name__", ["0d2T"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f45(r2) {
      let r3;
      r3 = [r2, null];
      if (get(this, "1") == null) {
        set(this, "1", r3);
      } else {
        set(get(this, ";"), 1, r3);
      }
      set(this, ";", r3);
      set(this, "length", +amount(get(this, "length")) + 1);
    });
    set(r1, "+tq5)", function f46() {
      set(this, "1", null);
      set(this, "length", 0);
    });
    set(r1, "8UMQ(", function f47(r2) {
      let r3, r4, r5;
      r3 = create(read(clip, "0d2T"));
      r4 = get(this, "1");
      while (r4 != null) {
        turn();
        r5 = get(r4, 0);
        r4 = get(r4, 1);
        if (callValue(r2, r5)) {
          call(r3, "*](", r5);
        }
      }
      return r3;
    });
    set(r1, "5qt3+", function f48() {
      let s0;
      if (get(this, "1") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, "1"), 0);
      }
      return s0;
    });
    set(r1, "1", null);
    set(r1, "6k9+D", function f49() {
      return get(this, "1") == null;
    });
    set(r1, "iterator", function f50() {
      return { "1": get(this, "1"), "1ll a": function f51() {
        return get(this, "1") != null;
      }, "7Y-7": function f52() {
        let r2;
        if (get(this, "1") != null) {
          r2 = get(get(this, "1"), 0);
          set(this, "1", get(get(this, "1"), 1));
          return r2;
        } else {
          return null;
        }
      } };
    });
    set(r1, ",QC3", function f53(r2) {
      let r3, r4, r5;
      r3 = create(read(clip, "[vXe-"));
      r4 = true;
      r5 = get(this, "1");
      while (r5 != null) {
        turn();
        if (r4) {
          r4 = false;
        } else {
          call(r3, "*](", r2);
        }
        call(r3, "*](", get(r5, 0));
        r5 = get(r5, 1);
      }
      return call(r3, "toString");
    });
    set(r1, "0f 5", function f54() {
      let s0;
      if (get(this, ";") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, ";"), 0);
      }
      return s0;
    });
    set(r1, "length", null);
    set(r1, "(KA", function f55(r2) {
      let r3, r4, r5;
      r3 = create(read(clip, "0d2T"));
      r4 = get(this, "1");
      while (r4 != null) {
        turn();
        r5 = get(r4, 0);
        r4 = get(r4, 1);
        call(r3, "*](", callValue(r2, r5));
      }
      return r3;
    });
    set(r1, "1AF", function f56() {
      let r2;
      if (get(this, "1") != null) {
        r2 = get(get(this, "1"), 0);
        set(this, "1", get(get(this, "1"), 1));
        if (get(this, "1") == null) {
          set(this, ";", null);
        }
        set(this, "length", +amount(get(this, "length")) - 1);
        return r2;
      } else {
        return null;
      }
    });
    set(r1, "push", function f57(r2) {
      let r3;
      r3 = [r2, get(this, "1")];
      set(this, "1", r3);
      if (get(this, ";") == null) {
        set(this, ";", r3);
      }
      set(this, "length", +amount(get(this, "length")) + 1);
    });
    set(r1, ";", null);
    set(r1, "0ENPA", function f58(r2) {
      let r3, r4;
      r3 = null;
      r4 = get(this, "1");
      while (r4 != null) {
        turn();
        if (get(r4, 0) != r2) {
          r3 = r4;
          r4 = get(r4, 1);
        } else {
          if (r3 == null) {
            set(this, "1", get(r4, 1));
          } else {
            set(r3, 1, get(r4, 1));
          }
          if (get(this, ";") == r4) {
            set(this, ";", r3);
          }
          set(this, "length", +amount(get(this, "length")) - 1);
          return true;
        }
      }
      return false;
    });
    set(r1, "toString", function f59() {
      let r2, r3, r4;
      r2 = create(read(clip, "[vXe-"));
      r3 = true;
      r4 = get(this, "1");
      call(r2, "*](", "{");
      while (r4 != null) {
        turn();
        if (r3) {
          r3 = false;
        } else {
          call(r2, "*](", ", ");
        }
        call(r2, "*](", get(r4, 0));
        r4 = get(r4, 1);
      }
      call(r2, "*](", "}");
      return call(r2, "toString");
    });
    t20 = read(clip, "9K");
    r1 = create(read(clip, "Object"));
    set(t20, "53kZ-(", r1);
    r2 = get(get(read(clip, "_global"), "9K"), "53kZ-(");
    t21 = namesOf(r2);
    s0 = t21;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f60() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f61(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f62(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
        if (r3 != null) {
          s0 = r2 == null;
        }
      }
      if (s0) {
        call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "sMod ERROR! (" + toText(r2) + "," + toText(r3) + ")", { "fileName": "Lib.hx", "lineNumber": 11, "className": "mt.bumdum.Num", "methodName": "sMod" });
        return r2;
      } else {
        while (!(amount(r2) < amount(r3))) {
          turn();
          r2 = amount(r2) - amount(r3);
        }
        while (amount(r2) < 0) {
          turn();
          r2 = add(r2, r3);
        }
        return r2;
      }
    });
    set(r0, "0Yj1", function f63(r2, r3) {
      while (amount(r2) > amount(r3)) {
        turn();
        r2 = amount(r2) - amount(r3) * 2;
      }
      while (amount(r2) < 0 - amount(r3)) {
        turn();
        r2 = add(r2, amount(r3) * 2);
      }
      return r2;
    });
    r0 = function f64() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f65(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f66(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "((")) - amount(get(r3, "(("));
      r5 = amount(get(r2, ")(")) - amount(get(r3, ")("));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    r0 = function f67() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f68(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f69(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f70(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f71(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f72(r2, r3, r4, r5) {
      let r6, r7, r8, r9, r10;
      if (r5 == null) {
        r5 = 0;
      }
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r4);
      r7 = create(get(read(clip, "[8X6+"), "Color"), r2);
      r8 = amount(r3) / 100;
      r9 = { "_": null };
      r10 = call(read(clip, "3Wt"), "9n6", 100 - amount(r3));
      set(r9, "ra", r10);
      set(r9, "ga", r10);
      set(r9, "ba", r10);
      set(r9, "aa", 100);
      set(r9, "rb", call(read(clip, "3Wt"), "9n6", add(amount(r8) * amount(get(r6, "=")), r5)));
      set(r9, "gb", call(read(clip, "3Wt"), "9n6", add(amount(r8) * amount(get(r6, "0")), r5)));
      set(r9, "bb", call(read(clip, "3Wt"), "9n6", add(amount(r8) * amount(get(r6, ")")), r5)));
      set(r9, "ab", 0);
      call(r7, "setTransform", r9);
    });
    set(r0, "(H5 S", function f73(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = -255;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r6 = create(get(read(clip, "[8X6+"), "Color"), r2);
      r7 = { "_": null };
      set(r7, "ra", 100);
      set(r7, "ga", 100);
      set(r7, "ba", 100);
      set(r7, "aa", 100);
      set(r7, "rb", call(read(clip, "3Wt"), "9n6", add(get(r5, "="), r4)));
      set(r7, "gb", call(read(clip, "3Wt"), "9n6", add(get(r5, "0"), r4)));
      set(r7, "bb", call(read(clip, "3Wt"), "9n6", add(get(r5, ")"), r4)));
      set(r7, "ab", 0);
      call(r6, "setTransform", r7);
    });
    set(r0, "+Dqv=(", function f74(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f75(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f76(r2) {
      let r3, r4, r5, r6, r7, r8, r9, r10, t1, t2;
      if (r2 == null) {
        r2 = call(read(clip, "Math"), "random");
      }
      r3 = 3;
      r4 = [0, 0, 0];
      r5 = 1 / amount(r3) * 2;
      r6 = 0;
      r7 = r3;
      while (amount(r6) < amount(r7)) {
        turn();
        r8 = r6;
        r6 = +amount(r6) + 1;
        r9 = add(r5, amount(r8) * 2 * amount(r5));
        r10 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r9) - amount(r2), 0.5);
        t1 = 1.5 - amount(call(read(clip, "Math"), "abs", r10)) * 3;
        t2 = read(clip, "Math");
        set(r4, r8, call(t2, "min", t1, 1));
      }
      return { "=": call(read(clip, "3Wt"), "9n6", amount(get(r4, 0)) * 255), "0": call(read(clip, "3Wt"), "9n6", amount(get(r4, 1)) * 255), ")": call(read(clip, "3Wt"), "9n6", amount(get(r4, 2)) * 255) };
    });
    r0 = function f77() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f78(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f79() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f80(r2, r3, r4, r5, r6) {
      let r7, r8;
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
      r7 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "GlowFilter"));
      set(r7, "blurX", r3);
      set(r7, "blurY", r3);
      set(r7, "strength", r4);
      set(r7, "color", r5);
      set(r7, "inner", r6);
      r8 = get(r2, "filters");
      call(r8, "push", r7);
      set(r2, "filters", r8);
    });
    set(r0, "-A=)", function f81(r2, r3, r4) {
      let r5, r6;
      if (r3 == null) {
        r3 = 0;
      }
      if (r4 == null) {
        r4 = 0;
      }
      r5 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "BlurFilter"));
      set(r5, "blurX", r3);
      set(r5, "blurY", r4);
      r6 = get(r2, "filters");
      call(r6, "push", r5);
      set(r2, "filters", r6);
    });
    set(r0, "=4H0", function f82(r2, r3, r4, r5) {
      let r6, r7, r8, r9, r10, r11, r12, r13, r14;
      if (r3 == null) {
        r3 = 1;
      }
      if (r4 == null) {
        r4 = 0;
      }
      if (r5 == null) {
        r5 = { "=": 0, "0": 0, ")": 0 };
      }
      r6 = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
      r7 = 0.25;
      r8 = 0.15;
      r9 = 0.6;
      r10 = [r7, r8, r9, 0, add(get(r5, "="), r4), r7, r8, r9, 0, add(get(r5, "0"), r4), r7, r8, r9, 0, add(get(r5, ")"), r4), 0, 0, 0, 1, 0];
      r11 = [];
      r12 = 0;
      r13 = get(r6, "length");
      while (amount(r12) < amount(r13)) {
        turn();
        r14 = r12;
        r12 = +amount(r12) + 1;
        set(r11, r14, amount(get(r6, r14)) * (1 - amount(r3)) + amount(get(r10, r14)) * amount(r3));
      }
      r12 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r12, "matrix", r11);
      r13 = get(r2, "filters");
      call(r13, "push", r12);
      set(r2, "filters", r13);
    });
    r0 = function f83(r2) {
      let r3, r0, r4, r5, r6;
      set(this, "+}B(", create(read(clip, "0d2T")));
      set(this, "4oIy{", create(read(clip, "0d2T")));
      call(r2, "attachMovie", "bg", "bg", 0);
      r3 = call(r2, "createEmptyMovieClip", "g", 5);
      r0 = 75;
      set(r3, "_yscale", 75);
      set(r3, "_xscale", r0);
      r4 = call(r3, "createEmptyMovieClip", "e", 5);
      set(this, "-EvF,(", create(get(read(clip, "9K"), "+7U K"), r4));
      set(r4, "cacheAsBitmap", true);
      r5 = call(r3, "createEmptyMovieClip", "f", 10);
      set(this, "]HiK;(", create(get(read(clip, "9K"), "+7U K"), r5));
      r6 = call(r2, "createEmptyMovieClip", "h", 10);
      set(this, "]}lAm", create(get(read(clip, "9K"), "+7U K"), r6));
      set(this, ";KbsD", false);
      call(read(clip, "}-VbH"), "5nwDR", false);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "+}B(", null);
    set(r1, "4)H)S", function f84(r2) {
      let r3, r4, r5, r6, r7, r8;
      r3 = null;
      r4 = 0;
      r5 = call(get(this, ";AH0"), "iterator");
      while (call(r5, "1ll a")) {
        turn();
        r6 = call(r5, "7Y-7");
        r7 = call(r6, "iterator");
        while (call(r7, "1ll a")) {
          turn();
          r8 = call(r7, "7Y-7");
          if (get(r8, "8sd[6") != null) {
            if (get(get(r8, "8sd[6"), "{9,B") == r2) {
              set(get(r8, "8sd[6"), ",fyRI", false);
              r4 = +amount(r4) + 1;
              if (r3 == null) {
                r3 = get(r8, "8sd[6");
              }
            }
          }
        }
      }
      if (call(r3, "8]l1)") != r4) {
        return false;
      } else {
        return true;
      }
    });
    set(r1, "994N=(", function f85() {
      let r2, r3, s0;
      r2 = call(this, "4)H)S", true);
      r3 = call(this, "4)H)S", false);
      s0 = r2;
      if (r2) {
        s0 = r3;
      }
      if (s0) {
        call(this, "4[K{k", null);
      } else if (r2) {
        call(this, "4[K{k", get(this, "{9,B"));
      } else if (r3) {
        call(this, "4[K{k", !get(this, "{9,B"));
      }
    });
    set(r1, "]}lAm", null);
    set(r1, "-EvF,(", null);
    set(r1, "]HiK;(", null);
    set(r1, "0EKsd", null);
    set(r1, "4oIy{", null);
    set(r1, ";AH0", null);
    set(r1, ";6aj0(", function f86() {
      let t1, t2;
      t1 = call(read(clip, "3Wt"), "random", 2) == 0;
      t2 = read(clip, "[Zk");
      return call(t2, "-5;Q", t1);
    });
    set(r1, "0D 6", function f87() {
      let r2, r3;
      if (get(this, "0EKsd") != null) {
        call(get(this, "0EKsd"), ";rOdZ");
      }
      label1: {
        if (amount(get(get(this, "4oIy{"), "length")) > 0) {
          r2 = call(get(this, "4oIy{"), "iterator");
          for (;;) {
            turn();
            if (call(r2, "1ll a")) {
              r3 = call(r2, "7Y-7");
              if (call(r3, "play")) {
                call(get(this, "4oIy{"), "0ENPA", r3);
              }
            } else {
              break label1;
            }
          }
        }
      }
      if (amount(get(get(this, "+}B("), "length")) > 0) {
        r2 = call(get(this, "+}B("), "iterator");
        while (call(r2, "1ll a")) {
          turn();
          r3 = call(r2, "7Y-7");
          if (call(r3, "play")) {
            call(get(this, "+}B("), "0ENPA", r3);
          }
        }
        if (get(get(this, "+}B("), "length") == 0) {
          call(this, "9EYsH");
          return;
        }
      }
    });
    set(r1, "}SC6", function f88(r2, r3) {
      let r4, t1, t2, r5, r6, r7, t3, s0;
      r4 = call(get(this, ";AH0"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        r6 = call(r5, "iterator");
        while (call(r6, "1ll a")) {
          turn();
          r7 = call(r6, "7Y-7");
          t3 = get(r7, "8sd[6") != null;
          s0 = t3;
          if (t3) {
            s0 = get(get(r7, "8sd[6"), "{9,B") == get(this, "{9,B");
          }
          if (s0) {
            call(get(r7, "8sd[6"), ",o}Bf");
          }
        }
      }
      t1 = call(read(clip, "[Zk"), "-Y=U", get(r2, "(("), get(r2, ")("), get(r3, "(("), get(r3, ")("));
      t2 = read(clip, "}-VbH");
      call(t2, ";ptpb", t1);
    });
    set(r1, "9EYsH", function f89() {
      call(this, "994N=(");
      call(read(clip, "}-VbH"), "5nwDR", false);
    });
    set(r1, "+oD9l", function f90(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, s0, s2, r11, r12, r13;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        s0 = this;
        s2 = r2;
        if (!r2) {
          s2 = r5;
        }
        if (s2) {
          s2 = r2;
          if (r2) {
            s2 = r5;
          }
          s2 = !s2;
        }
        set(s0, "{9,B", s2);
        if (get(this, "{9,B")) {
          call(read(clip, "}-VbH"), "0UN5I", get(read(clip, "=(,aA"), "{2-jW"), get(read(clip, "=(,aA"), "(1Vo"));
        } else {
          call(read(clip, "}-VbH"), "0UN5I", get(read(clip, "=(,aA"), "(1Vo"), get(read(clip, "=(,aA"), "{2-jW"));
        }
        set(this, ";AH0", create(read(clip, "Array")));
        r6 = 0;
        r7 = amount(get(read(clip, "=(,aA"), "243;O")) * 2 - 1;
        while (amount(r6) < amount(r7)) {
          turn();
          r8 = r6;
          r6 = +amount(r6) + 1;
          set(get(this, ";AH0"), r8, create(read(clip, "Array")));
          if (amount(r8) < amount(get(read(clip, "=(,aA"), "243;O"))) {
            s0 = 0;
          } else {
            s0 = amount(r8) - amount(get(read(clip, "=(,aA"), "243;O")) + 1;
          }
          r9 = s0;
          r10 = add(get(read(clip, "=(,aA"), "243;O"), r8);
          if (!(amount(r8) < amount(get(read(clip, "=(,aA"), "243;O")))) {
            r10 = amount(r10) - (amount(r8) - amount(get(read(clip, "=(,aA"), "243;O")) + 1) * 2;
          }
          r11 = r9;
          r12 = add(r9, r10);
          while (amount(r11) < amount(r12)) {
            turn();
            r13 = r11;
            r11 = +amount(r11) + 1;
            set(get(get(this, ";AH0"), r8), r13, create(read(clip, "+V+K"), this, r8, r13));
          }
        }
        r6 = call(get(read(clip, "=(,aA"), "-xypJ"), "iterator");
        while (call(r6, "1ll a")) {
          turn();
          r7 = call(r6, "7Y-7");
          call(get(get(get(this, ";AH0"), get(r7, 0)), get(r7, 1)), "*;rQB(", false);
        }
        r6 = call(get(read(clip, "=(,aA"), ";;mE9("), "iterator");
        while (call(r6, "1ll a")) {
          turn();
          r7 = call(r6, "7Y-7");
          call(get(get(get(this, ";AH0"), get(r7, 0)), get(r7, 1)), "*;rQB(", true);
        }
        call(this, "4fHu{");
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        r8 = get(r4, 5);
        if (!call(read(clip, "}-VbH"), "9UeAW")) {
          call(read(clip, "}-VbH"), "5nwDR", true);
        }
        r9 = get(get(get(this, ";AH0"), r6), r5);
        r10 = get(get(get(this, ";AH0"), r8), r7);
        call(get(r9, "8sd[6"), "(As7K", r10);
      }
    });
    set(r1, "+Du}V", function f91() {
      let r2, r3, r4, r5;
      r2 = call(get(this, ";AH0"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        r4 = call(r3, "iterator");
        while (call(r4, "1ll a")) {
          turn();
          r5 = call(r4, "7Y-7");
          if (get(r5, "8sd[6") != null) {
            call(get(r5, "8sd[6"), "}ZF-m");
          }
        }
      }
      call(this, "4fHu{");
    });
    set(r1, "4fHu{", function f92() {
      let t1, s0, r2, r3, r4, r5, t2, t3;
      if (get(this, ";KbsD")) {
        return undefined;
      } else {
        t1 = call(read(clip, "}-VbH"), "4mok0");
        s0 = t1;
        if (t1) {
          t3 = call(read(clip, "}-VbH"), "+4Z+[");
          s0 = t3;
          if (t3) {
            s0 = !call(read(clip, "}-VbH"), "9UeAW");
          }
        }
        label3: {
          if (s0) {
            r2 = call(get(this, ";AH0"), "iterator");
            for (;;) {
              turn();
              if (call(r2, "1ll a")) {
                r3 = call(r2, "7Y-7");
                r4 = call(r3, "iterator");
                while (call(r4, "1ll a")) {
                  turn();
                  r5 = call(r4, "7Y-7");
                  t2 = get(r5, "8sd[6") != null;
                  s0 = t2;
                  if (t2) {
                    s0 = get(get(r5, "8sd[6"), "{9,B") == get(this, "{9,B");
                  }
                  if (s0) {
                    call(get(r5, "8sd[6"), "]0SNe");
                  }
                }
              } else {
                break label3;
              }
            }
          }
        }
      }
    });
    set(r1, "8Z[e,(", function f93(r2) {
      let s0, r3, r4, t1, t2, r5, r6, r7, t3;
      if (r2) {
        s0 = get(this, "{9,B");
      } else {
        s0 = !get(this, "{9,B");
      }
      r3 = s0;
      r4 = call(get(this, ";AH0"), "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        r6 = call(r5, "iterator");
        while (call(r6, "1ll a")) {
          turn();
          r7 = call(r6, "7Y-7");
          t3 = get(r7, "8sd[6") != null;
          s0 = t3;
          if (t3) {
            s0 = get(get(r7, "8sd[6"), "{9,B") == r3;
          }
          if (s0) {
            call(get(r7, "8sd[6"), " *_dh");
          }
        }
      }
      t1 = callValue(read(clip, "]6=8H("), "7T4cF(", read(clip, "}-VbH"));
      t2 = get(read(clip, " D(1"), "{-kxL");
      callValue(call(t2, "+TOS,(", t1, 3000));
    });
    set(r1, "{9,B", null);
    set(r1, "4[K{k", function f94(r2) {
      set(this, ";KbsD", true);
      call(read(clip, "}-VbH"), "4[K{k", r2);
    });
    set(r1, ";KbsD", null);
    r0 = function f95(r2, r3, r4) {
      set(this, "+-(0", r2);
      set(this, "]P0*", r3);
      set(this, "{9,B", r4);
      set(this, ",fyRI", false);
      call(this, "}ZF-m");
    };
    write(clip, "+Og(M", r0);
    set(r0, "__name__", ["+Og(M"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "(rbnA", null);
    set(r1, "62L2q", function f96(r2) {
      if (get(this, "(waj1") != null) {
        call(get(this, "(waj1"), "removeMovieClip");
        set(this, "(waj1", null);
      }
      if (get(r2, "8sd[6") != null) {
        call(get(r2, "8sd[6"), "+-=)");
        set(r2, "8sd[6", null);
      }
      set(get(this, "]P0*"), "8sd[6", null);
      set(r2, "8sd[6", this);
      set(this, "]P0*", r2);
      call(this, "}ZF-m");
    });
    set(r1, "+-=)", function f97() {
      let t1, t2, t3, t4, t5;
      call(get(this, "}J"), "removeMovieClip");
      if (!call(read(clip, "}-VbH"), "9UeAW")) {
        set(this, "}J", call(get(get(this, "+-(0"), "]HiK;("), "*=_p_", "blow", get(read(clip, "=(,aA"), "3gyu]")));
        set(get(this, "}J"), "_x", get(get(get(this, "]P0*"), "}J"), "_x"));
        set(get(this, "}J"), "_y", get(get(get(this, "]P0*"), "}J"), "_y"));
        t1 = callValue(read(clip, "]6=8H("), "9T54", this);
        t2 = get(read(clip, "+Og(M"), "3w[uA(");
        t3 = get(this, "}J");
        t4 = create(read(clip, "]YKP]"), t3, t2, 0, t1);
        t5 = get(get(this, "+-(0"), "+}B(");
        call(t5, "*](", t4);
      }
    });
    set(r1, "]P0*", null);
    set(r1, "8]l1)", function f98() {
      let r2, r3, t1, s0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12;
      r2 = 1;
      set(this, ",fyRI", true);
      r3 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), ";kE I"));
      t1 = get(r3, "8sd[6") != null;
      s0 = t1;
      if (t1) {
        t12 = get(get(r3, "8sd[6"), "{9,B") == get(this, "{9,B");
        s0 = t12;
        if (t12) {
          s0 = !get(get(r3, "8sd[6"), ",fyRI");
        }
      }
      if (s0) {
        r2 = add(r2, call(get(r3, "8sd[6"), "8]l1)"));
      }
      r3 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "3cNTF("));
      t2 = get(r3, "8sd[6") != null;
      s0 = t2;
      if (t2) {
        t11 = get(get(r3, "8sd[6"), "{9,B") == get(this, "{9,B");
        s0 = t11;
        if (t11) {
          s0 = !get(get(r3, "8sd[6"), ",fyRI");
        }
      }
      if (s0) {
        r2 = add(r2, call(get(r3, "8sd[6"), "8]l1)"));
      }
      r3 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "-iJBF("));
      t3 = get(r3, "8sd[6") != null;
      s0 = t3;
      if (t3) {
        t10 = get(get(r3, "8sd[6"), "{9,B") == get(this, "{9,B");
        s0 = t10;
        if (t10) {
          s0 = !get(get(r3, "8sd[6"), ",fyRI");
        }
      }
      if (s0) {
        r2 = add(r2, call(get(r3, "8sd[6"), "8]l1)"));
      }
      r3 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "]S}HL"));
      t4 = get(r3, "8sd[6") != null;
      s0 = t4;
      if (t4) {
        t9 = get(get(r3, "8sd[6"), "{9,B") == get(this, "{9,B");
        s0 = t9;
        if (t9) {
          s0 = !get(get(r3, "8sd[6"), ",fyRI");
        }
      }
      if (s0) {
        r2 = add(r2, call(get(r3, "8sd[6"), "8]l1)"));
      }
      r3 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "1a (M"));
      t5 = get(r3, "8sd[6") != null;
      s0 = t5;
      if (t5) {
        t8 = get(get(r3, "8sd[6"), "{9,B") == get(this, "{9,B");
        s0 = t8;
        if (t8) {
          s0 = !get(get(r3, "8sd[6"), ",fyRI");
        }
      }
      if (s0) {
        r2 = add(r2, call(get(r3, "8sd[6"), "8]l1)"));
      }
      r3 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "5X+AM"));
      t6 = get(r3, "8sd[6") != null;
      s0 = t6;
      if (t6) {
        t7 = get(get(r3, "8sd[6"), "{9,B") == get(this, "{9,B");
        s0 = t7;
        if (t7) {
          s0 = !get(get(r3, "8sd[6"), ",fyRI");
        }
      }
      if (s0) {
        r2 = add(r2, call(get(r3, "8sd[6"), "8]l1)"));
      }
      return r2;
    });
    set(r1, ",fyRI", null);
    set(r1, "}ZF-m", function f99() {
      let s0;
      if (get(this, "}J") == null) {
        set(this, "}J", call(get(get(this, "+-(0"), "]HiK;("), "*=_p_", "token", get(read(clip, "=(,aA"), "2c[TV")));
      }
      if (!call(read(clip, "}-VbH"), "9UeAW")) {
        set(get(this, "}J"), "_x", get(get(get(this, "]P0*"), "}J"), "_x"));
        set(get(this, "}J"), "_y", get(get(get(this, "]P0*"), "}J"), "_y"));
        set(get(this, "}J"), "_visible", true);
        set(get(this, "}J"), "_alpha", 100);
        if (get(this, "{9,B")) {
          s0 = 2;
        } else {
          s0 = 1;
        }
        call(get(this, "}J"), "gotoAndStop", s0);
      }
    });
    set(r1, "+-(0", null);
    set(r1, "]0SNe", function f100() {
      set(get(this, "}J"), "onRelease", callValue(read(clip, "]6=8H("), "9,s0b", this));
      call(this, "05))_");
    });
    set(r1, "9,s0b", function f101() {
      let s0, r0, t1, r2, r3;
      set(get(this, "+-(0"), "0EKsd", this);
      set(get(this, "}J"), "_alpha", 20);
      set(this, "(waj1", call(get(get(this, "+-(0"), "]HiK;("), "*=_p_", "token", 2));
      set(get(this, "(waj1"), "onRelease", callValue(read(clip, "]6=8H("), "4zIjK", this));
      if (get(this, "{9,B")) {
        s0 = 2;
      } else {
        s0 = 1;
      }
      call(get(this, "(waj1"), "gotoAndStop", s0);
      r0 = 110;
      t1 = get(this, "(waj1");
      set(get(this, "(waj1"), "_yscale", 110);
      set(t1, "_xscale", r0);
      call(this, ";rOdZ");
      r2 = call(call(this, "4 ETZ"), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        call(get(r3, "}J"), "gotoAndStop", 2);
      }
    });
    set(r1, "9T54", function f102() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
      call(this, "]tfwc");
    });
    set(r1, "}J", null);
    set(r1, "(waj1", null);
    set(r1, "}StDC", null);
    set(r1, "4zIjK", function f103() {
      let r2, r3, r4, r5;
      r2 = call(this, "4 ETZ");
      r3 = null;
      r4 = call(r2, "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        if (call(get(r5, "}J"), "hitTest", get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "_xmouse"), get(get(get(read(clip, "[8X6+"), "1ni"), "_root"), "_ymouse"), true)) {
          r3 = r5;
          break;
        }
      }
      if (r3 != null) {
        call(get(this, "+-(0"), "}SC6", get(this, "]P0*"), r3);
        call(this, ",o}Bf");
      } else {
        call(this, "]0SNe");
        set(get(this, "+-(0"), "0EKsd", null);
        call(get(this, "(waj1"), "removeMovieClip");
        set(this, "(waj1", null);
        set(get(this, "}J"), "_alpha", 100);
        call(this, "}ZF-m");
      }
      r4 = call(r2, "iterator");
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        call(get(r5, "}J"), "gotoAndStop", 1);
      }
    });
    set(r1, "(As7K", function f104(v6) {
      let v7_K, s0, r2;
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        call(this, "62L2q", v6);
      } else {
        set(this, "(waj1", call(get(get(this, "+-(0"), "]HiK;("), "*=_p_", "token", get(read(clip, "=(,aA"), "1IA9-")));
        if (get(this, "{9,B")) {
          s0 = 2;
        } else {
          s0 = 1;
        }
        call(get(this, "(waj1"), "gotoAndStop", s0);
        set(get(this, "}J"), "_visible", false);
        r2 = create(read(clip, "+7{HI("), get(this, "(waj1"), get(this, "}J"), get(v6, "}J"));
        v7_K = this;
        set(r2, "7iP=3", function f105() {
          call(v7_K, "62L2q", v6);
        });
        call(get(get(this, "+-(0"), "+}B("), "*](", r2);
      }
    });
    set(r1, "4 ETZ", function f106() {
      let r2, r3, r4, r5, r6, r7, r8, r9;
      r2 = create(read(clip, "Array"));
      r3 = call(get(this, "]P0*"), "02Hl(", get(read(clip, "[sx1E"), "]S}HL"));
      r4 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "]S}HL"), r3, get(this, "{9,B"));
      if (r4 != null) {
        call(r2, "push", r4);
      }
      r5 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), ";kE I"), r3, get(this, "{9,B"));
      if (r5 != null) {
        call(r2, "push", r5);
      }
      r3 = call(get(this, "]P0*"), "02Hl(", get(read(clip, "[sx1E"), "5X+AM"));
      r6 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "5X+AM"), r3, get(this, "{9,B"));
      if (r6 != null) {
        call(r2, "push", r6);
      }
      r7 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "3cNTF("), r3, get(this, "{9,B"));
      if (r7 != null) {
        call(r2, "push", r7);
      }
      r3 = call(get(this, "]P0*"), "02Hl(", get(read(clip, "[sx1E"), "1a (M"));
      r8 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "1a (M"), r3, get(this, "{9,B"));
      if (r8 != null) {
        call(r2, "push", r8);
      }
      r9 = call(get(this, "]P0*"), ";igML", get(read(clip, "[sx1E"), "-iJBF("), r3, get(this, "{9,B"));
      if (r9 != null) {
        call(r2, "push", r9);
      }
      return r2;
    });
    set(r1, "05))_", function f107() {
      if (get(this, "(rbnA") == null) {
        set(this, "}StDC", call(get(get(this, "+-(0"), "]HiK;("), "*=_p_", "token", get(read(clip, "=(,aA"), "-Czp]")));
        set(get(this, "}StDC"), "_x", get(get(get(this, "]P0*"), "}J"), "_x"));
        set(get(this, "}StDC"), "_y", get(get(get(this, "]P0*"), "}J"), "_y"));
        call(get(this, "}StDC"), "stop");
        set(get(this, "}StDC"), "blendMode", "add");
        set(get(this, "}StDC"), "_alpha", 0);
        call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(this, "}StDC"), 16777215, 0);
        set(this, "(rbnA", create(read(clip, "{}LG]"), get(this, "}StDC")));
        call(get(get(this, "+-(0"), "4oIy{"), "*](", get(this, "(rbnA"));
      }
    });
    set(r1, " *_dh", function f108() {
      call(this, "]tfwc");
      set(this, "}StDC", call(get(get(this, "+-(0"), "]HiK;("), "*=_p_", "token", get(read(clip, "=(,aA"), "-Czp]")));
      set(get(this, "}StDC"), "_x", get(get(get(this, "]P0*"), "}J"), "_x"));
      set(get(this, "}StDC"), "_y", get(get(get(this, "]P0*"), "}J"), "_y"));
      call(get(this, "}StDC"), "stop");
      set(get(this, "}StDC"), "blendMode", "add");
      set(get(this, "}StDC"), "_alpha", 0);
      call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "(H5 S", get(this, "}StDC"), 16777215, 0);
      set(this, "(rbnA", create(read(clip, "{}LG]"), get(this, "}StDC"), 2));
      call(get(get(this, "+-(0"), "4oIy{"), "*](", get(this, "(rbnA"));
    });
    set(r1, ",o}Bf", function f109() {
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onRelease");
      if (get(this, "(waj1") != null) {
        call(get(this, "(waj1"), "removeMovieClip");
        set(this, "(waj1", null);
      }
      call(this, "]tfwc");
      call(this, "}ZF-m");
    });
    set(r1, "]tfwc", function f110() {
      if (get(this, "(rbnA") != null) {
        call(get(get(this, "+-(0"), "4oIy{"), "0ENPA", get(this, "(rbnA"));
        set(this, "(rbnA", null);
        call(get(this, "}StDC"), "removeMovieClip");
        set(this, "}StDC", null);
      }
    });
    set(r1, "{9,B", null);
    set(r1, ";rOdZ", function f111() {
      set(get(this, "(waj1"), "_x", get(get(get(this, "}J"), "_parent"), "_xmouse"));
      set(get(this, "(waj1"), "_y", get(get(get(this, "}J"), "_parent"), "_ymouse"));
    });
    r0 = function f112() {
    };
    write(clip, "4+=I", r0);
    set(r0, "__name__", ["4+=I"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", null);
    r0 = function f113(r2, r3, r4, r5, r6, r7, r8) {
      let s0, s2;
      set(this, "}J", r2);
      set(this, "]XX}5", get(r3, "]XX}5"));
      set(this, "8q0", get(r3, "8q0"));
      s0 = this;
      if (r4 == null) {
        s2 = 0;
      } else {
        s2 = r4;
      }
      set(s0, "{5}D", s2);
      set(this, "7-,", 0);
      set(this, "length", add(amount(get(this, "8q0")) - amount(get(this, "]XX}5")), get(this, "{5}D")));
      set(this, "7iP=3", r5);
      set(this, ",0Kly", r7);
      set(this, "0P;-", r6);
      set(this, "4MC5", r8);
      if (get(this, "0P;-")) {
        set(get(this, "}J"), "_xscale", amount(get(get(this, "}J"), "_xscale")) * -1);
      }
    };
    write(clip, "]YKP]", r0);
    set(r0, "__name__", ["]YKP]"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "7-,", null);
    set(r1, "8q0", null);
    set(r1, "0P;-", null);
    set(r1, "length", null);
    set(r1, "4MC5", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f114() {
      let r2, t1, t2, r3, s0;
      r2 = get(get(read(clip, "9K"), "{-kxL"), "-V;B");
      set(this, "7-,", add(get(this, "7-,"), r2));
      if (!(amount(get(this, "7-,")) < amount(get(this, "{5}D")))) {
        t1 = call(read(clip, "3Wt"), "9n6", amount(add(get(this, "]XX}5"), get(this, "7-,"))) - amount(get(this, "{5}D")));
        t2 = get(this, "}J");
        call(t2, "gotoAndStop", t1);
        if (callValue(read(clip, "]6=8H("), ",0Kly", this) != null) {
          call(this, ",0Kly", get(this, "}J"), amount(r2) / (amount(get(this, "8q0")) - amount(get(this, "]XX}5"))));
        }
      }
      r3 = !(amount(get(this, "7-,")) < amount(get(this, "length")));
      s0 = r3;
      if (r3) {
        s0 = get(this, "4MC5");
      }
      if (s0) {
        set(this, "7-,", amount(get(this, "7-,")) - amount(get(this, "length")));
        return false;
      } else {
        s0 = r3;
        if (r3) {
          s0 = callValue(read(clip, "]6=8H("), "7iP=3", this) != null;
        }
        if (s0) {
          call(this, "7iP=3");
          if (get(this, "0P;-")) {
            set(get(this, "}J"), "_xscale", amount(get(get(this, "}J"), "_xscale")) * -1);
          }
        }
        return r3;
      }
    });
    set(r1, "]XX}5", null);
    set(r1, "{5}D", null);
    r0 = function f115(r2, r3, r4, r5, r6, r7) {
      let s0, s2;
      set(this, "}J", r2);
      set(this, "]XX}5", get(r3, "]XX}5"));
      set(this, "8q0", get(r3, "8q0"));
      set(this, "26;mF(", r4);
      s0 = this;
      if (r5 == null) {
        s2 = 0;
      } else {
        s2 = r5;
      }
      set(s0, "{5}D", s2);
      set(this, "7-,", 0);
      set(this, "length", add(get(this, "{5}D"), get(this, "26;mF(")));
      set(this, "7iP=3", r6);
      set(this, ",0Kly", r7);
    };
    write(clip, "5{PM]", r0);
    set(r0, "__name__", ["5{PM]"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "7-,", null);
    set(r1, "26;mF(", null);
    set(r1, "8q0", null);
    set(r1, "length", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f116() {
      let r2, r3, s0;
      r2 = get(get(read(clip, "9K"), "{-kxL"), "-V;B");
      set(this, "7-,", add(get(this, "7-,"), r2));
      if (!(amount(get(this, "7-,")) < amount(get(this, "{5}D")))) {
        set(get(this, "}J"), "_x", add(get(get(this, "]XX}5"), "(("), (amount(get(get(this, "8q0"), "((")) - amount(get(get(this, "]XX}5"), "(("))) * ((amount(get(this, "7-,")) - amount(get(this, "{5}D"))) / amount(get(this, "26;mF(")))));
        set(get(this, "}J"), "_y", add(get(get(this, "]XX}5"), ")("), (amount(get(get(this, "8q0"), ")(")) - amount(get(get(this, "]XX}5"), ")("))) * ((amount(get(this, "7-,")) - amount(get(this, "{5}D"))) / amount(get(this, "26;mF(")))));
        if (callValue(read(clip, "]6=8H("), ",0Kly", this) != null) {
          call(this, ",0Kly", get(this, "}J"), amount(r2) / amount(get(this, "26;mF(")));
        }
      }
      r3 = !(amount(get(this, "7-,")) < amount(get(this, "length")));
      s0 = r3;
      if (r3) {
        s0 = callValue(read(clip, "]6=8H("), "7iP=3", this) != null;
      }
      if (s0) {
        call(this, "7iP=3");
      }
      return r3;
    });
    set(r1, "]XX}5", null);
    set(r1, "{5}D", null);
    r0 = function f117(r2, r3) {
      set(this, "}J", r2);
      set(this, "7-,", 0);
      set(this, "}Yax5", r3);
      if (get(this, "}Yax5") == null) {
        set(this, "}Yax5", 5);
      }
      call(this, "play");
    };
    write(clip, "{}LG]", r0);
    set(r0, "__name__", ["{}LG]"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "7-,", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f118() {
      let r2, r3;
      r2 = get(get(read(clip, "9K"), "{-kxL"), "-V;B");
      set(this, "7-,", add(get(this, "7-,"), r2));
      r3 = 5 + 5 * amount(call(read(clip, "Math"), "sin", amount(get(this, "7-,")) / amount(get(this, "}Yax5"))));
      set(get(this, "}J"), "_alpha", r3);
      return false;
    });
    set(r1, "}Yax5", null);
    r0 = function f119(r2, r3, r4) {
      let t1, t2;
      set(this, "}J", r2);
      set(this, " [", r4);
      set(this, "7-,", 0);
      set(get(this, "}J"), "_x", get(r3, "_x"));
      set(get(this, "}J"), "_y", get(r3, "_y"));
      set(this, "3pAH", 0);
      set(this, "]XX}5", { "((": get(get(this, "}J"), "_x"), ")(": get(get(this, "}J"), "_y") });
      t1 = add(call(read(clip, "Math"), "pow", amount(get(get(this, " ["), "_x")) - amount(get(get(this, "}J"), "_x")), 2), call(read(clip, "Math"), "pow", amount(get(get(this, " ["), "_y")) - amount(get(get(this, "}J"), "_y")), 2));
      t2 = read(clip, "Math");
      set(this, "length", call(t2, "sqrt", t1));
    };
    write(clip, "+7{HI(", r0);
    set(r0, "__name__", ["+7{HI("]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "7-,", null);
    set(r1, "length", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f120() {
      let r2;
      r2 = amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")) * 8;
      set(this, "7-,", add(get(this, "7-,"), r2));
      if (amount(get(this, "7-,")) > amount(get(this, "length")) / 2) {
        set(this, "3pAH", amount(get(this, "3pAH")) - amount(r2) / amount(get(this, "length")) * 40);
      } else {
        set(this, "3pAH", add(get(this, "3pAH"), amount(r2) / amount(get(this, "length")) * 40));
      }
      set(get(this, "}J"), "_x", add(get(get(this, "]XX}5"), "(("), (amount(get(get(this, " ["), "_x")) - amount(get(get(this, "]XX}5"), "(("))) * (amount(get(this, "7-,")) / amount(get(this, "length")))));
      set(get(this, "}J"), "_y", amount(add(get(get(this, "]XX}5"), ")("), (amount(get(get(this, " ["), "_y")) - amount(get(get(this, "]XX}5"), ")("))) * (amount(get(this, "7-,")) / amount(get(this, "length"))))) - amount(get(this, "3pAH")) / 4);
      set(get(this, "}J"), "_xscale", add(100, get(this, "3pAH")));
      set(get(this, "}J"), "_yscale", add(100, get(this, "3pAH")));
      if (amount(get(this, "7-,")) < amount(get(this, "length"))) {
        call(this, ",0Kly", get(this, "}J"), amount(r2) / amount(get(this, "length")));
        return false;
      } else {
        call(this, "7iP=3");
        return true;
      }
    });
    set(r1, "]XX}5", null);
    set(r1, " [", null);
    set(r1, "3pAH", null);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(r0, "__res", {});
    try {
      set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      write(clip, "__eval", function f121(r2) {
        return read(clip, r2);
      });
      set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
      set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(read(clip, "=(,aA"), "243;O", 5);
      set(read(clip, "=(,aA"), "-xypJ", [[0, 0], [0, 3], [1, 5], [3, 0], [5, 1], [8, 4], [4, 8], [8, 7], [7, 8]]);
      set(read(clip, "=(,aA"), ";;mE9(", [[0, 1], [1, 0], [0, 4], [4, 0], [3, 7], [5, 8], [7, 3], [8, 5], [8, 8]]);
      set(read(clip, "=(,aA"), "3gyu]", 1);
      set(read(clip, "=(,aA"), "2c[TV", 2);
      set(read(clip, "=(,aA"), "-Czp]", 3);
      set(read(clip, "=(,aA"), "1IA9-", 4);
      set(read(clip, "=(,aA"), "{2-jW", 844941);
      set(read(clip, "=(,aA"), "(1Vo", 15318550);
      set(get(read(clip, " D(1"), "{-kxL"), "-_d +", create(read(clip, "Array")));
      set(read(clip, "+Og(M"), "3w[uA(", { "]XX}5": 1, "8q0": 10 });
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];
