// Généré depuis boum.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, call, callSuper, callSuperMethod, callValue, caught, create, extend, get, implement, namesOf, read, remove, set, toText, turn, typeOf, write,
}) => [
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25;
    write(clip, "1X*D5", function f2() {
      return call(get(this, "}CcnK("), "join", ".");
    });
    r1 = create(read(clip, "Object"));
    write(clip, "[8X6+", r1);
    r2 = get(read(clip, "_global"), "[8X6+");
    t1 = namesOf(r2);
    s0 = t1;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t2 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t2, "}ZF-m", r1);
    r2 = get(get(read(clip, "_global"), "[8X6+"), "}ZF-m");
    t3 = namesOf(r2);
    s0 = t3;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f3() {
      set(this, "[(Rl4", 0);
    };
    write(clip, "0d2T", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["0d2T"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "*](", function f4(r2) {
      let r3;
      r3 = [r2, null];
      if (get(this, "1") == null) {
        set(this, "1", r3);
      } else {
        set(get(this, ";"), 1, r3);
      }
      set(this, ";", r3);
      set(this, "[(Rl4", +amount(get(this, "[(Rl4")) + 1);
    });
    set(r1, "+tq5)", function f5() {
      set(this, "1", null);
      set(this, "[(Rl4", 0);
    });
    set(r1, "8UMQ(", function f6(r2) {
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
    set(r1, "5qt3+", function f7() {
      let s0;
      if (get(this, "1") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, "1"), 0);
      }
      return s0;
    });
    set(r1, "1", null);
    set(r1, "6k9+D", function f8() {
      return get(this, "1") == null;
    });
    set(r1, "iterator", function f9() {
      return { "7Y-7": function f10() {
        let r2;
        if (get(this, "1") != null) {
          r2 = get(get(this, "1"), 0);
          set(this, "1", get(get(this, "1"), 1));
          return r2;
        } else {
          return null;
        }
      }, "1ll a": function f11() {
        return get(this, "1") != null;
      }, "1": get(this, "1") };
    });
    set(r1, ",QC3", function f12(r2) {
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
    set(r1, "0f 5", function f13() {
      let s0;
      if (get(this, ";") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, ";"), 0);
      }
      return s0;
    });
    set(r1, "[(Rl4", null);
    set(r1, "(KA", function f14(r2) {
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
    set(r1, "1AF", function f15() {
      let r2;
      if (get(this, "1") != null) {
        r2 = get(get(this, "1"), 0);
        set(this, "1", get(get(this, "1"), 1));
        if (get(this, "1") == null) {
          set(this, ";", null);
        }
        set(this, "[(Rl4", +amount(get(this, "[(Rl4")) - 1);
        return r2;
      } else {
        return null;
      }
    });
    set(r1, "- L9", function f16(r2) {
      let r3;
      r3 = [r2, get(this, "1")];
      set(this, "1", r3);
      if (get(this, ";") == null) {
        set(this, ";", r3);
      }
      set(this, "[(Rl4", +amount(get(this, "[(Rl4")) + 1);
    });
    set(r1, ";", null);
    set(r1, "0ENPA", function f17(r2) {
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
          set(this, "[(Rl4", +amount(get(this, "[(Rl4")) - 1);
          return true;
        }
      }
      return false;
    });
    set(r1, "toString", function f18() {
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
    r1 = create(read(clip, "Object"));
    write(clip, "9K", r1);
    r2 = get(read(clip, "_global"), "9K");
    t4 = namesOf(r2);
    s0 = t4;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t5 = read(clip, "9K");
    r1 = create(read(clip, "Object"));
    set(t5, "53kZ-(", r1);
    r2 = get(get(read(clip, "_global"), "9K"), "53kZ-(");
    t6 = namesOf(r2);
    s0 = t6;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f19(r2) {
      set(this, "-iB=", r2);
      set(get(this, "-iB="), "obj", this);
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "*](", this);
      set(this, "((", 0);
      set(this, ")(", 0);
      set(get(this, "-iB="), "_x", -100);
      set(get(this, "-iB="), "_y", -100);
      set(this, "5DZk5", 100);
    };
    set(get(read(clip, "9K"), "53kZ-("), "-0]rl", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["9K", "53kZ-(", "-0]rl"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, ")153L", function f20(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "atan2", r4, r3);
    });
    set(r1, "}1A{_", function f21(r2) {
      let r3, r4;
      r3 = amount(get(r2, "((")) - amount(get(this, "(("));
      r4 = amount(get(r2, ")(")) - amount(get(this, ")("));
      return call(read(clip, "Math"), "sqrt", amount(r3) * amount(r3) + amount(r4) * amount(r4));
    });
    set(r1, "9T54", function f22() {
      call(get(this, "-iB="), "removeMovieClip");
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "0ENPA", this);
    });
    set(r1, "-iB=", null);
    set(r1, "5DZk5", null);
    set(r1, "3BjX_", function f23(r2) {
      set(this, "5DZk5", r2);
      set(get(this, "-iB="), "_xscale", r2);
      set(get(this, "-iB="), "_yscale", r2);
    });
    set(r1, "2sngh", function f24(r2, r3, r4) {
      let r5, r6;
      if (r4 == null) {
        r4 = 1 / 0;
      }
      r5 = amount(get(r2, "((")) - amount(get(this, "(("));
      r6 = amount(get(r2, ")(")) - amount(get(this, ")("));
      set(this, "((", add(get(this, "(("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r5) * amount(r3), r4)));
      set(this, ")(", add(get(this, ")("), call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r4), amount(r6) * amount(r3), r4)));
    });
    set(r1, "87vE7(", function f25() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "4u=dZ", function f26() {
      set(get(this, "-iB="), "_x", get(this, "(("));
      set(get(this, "-iB="), "_y", get(this, ")("));
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = create(read(clip, "Object"));
    write(clip, "+eFiE", r0);
    set(r0, ",Wsq6", ["+eFiE"]);
    t7 = ["-9l7M"];
    set(t7, "+E4qB", r0);
    set(r0, "-9l7M", t7);
    t8 = ["[Xj;M"];
    set(t8, "+E4qB", r0);
    set(r0, "[Xj;M", t8);
    t9 = ["1+cdJ("];
    set(t9, "+E4qB", r0);
    set(r0, "1+cdJ(", t9);
    t10 = ["[lR }"];
    set(t10, "+E4qB", r0);
    set(r0, "[lR }", t10);
    t11 = ["}E_]"];
    set(t11, "+E4qB", r0);
    set(r0, "}E_]", t11);
    t12 = ["1fsHM"];
    set(t12, "+E4qB", r0);
    set(r0, "1fsHM", t12);
    t13 = ["]lMII("];
    set(t13, "+E4qB", r0);
    set(r0, "]lMII(", t13);
    t14 = ["=52Bs"];
    set(t14, "+E4qB", r0);
    set(r0, "=52Bs", t14);
    r0 = function f27() {
    };
    write(clip, "96nT}", r0);
    set(r0, "}CcnK(", ["96nT}"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r0, "]*4Go", function f28(r2) {
      let r3, t1, s0;
      r3 = typeOf(r2);
      if (r3 != "number") {
        s0 = r2 == true;
        if (r2 != true) {
          s0 = r2 == false;
        }
        if (s0) {
          return get(read(clip, "+eFiE"), "-9l7M");
        } else if (r2 != null) {
          if (r3 != "function") {
            s0 = r3 == "object";
            if (r3 != "object") {
              s0 = r3 == "string";
            }
            if (s0) {
              if (get(r2, "+E4qB") == null) {
                return get(read(clip, "+eFiE"), "]lMII(");
              } else {
                return get(read(clip, "+eFiE"), "[Xj;M");
              }
            } else {
              return get(read(clip, "+eFiE"), "=52Bs");
            }
          } else if (get(r2, "-+*;G") != null) {
            return get(read(clip, "+eFiE"), "]lMII(");
          } else {
            return get(read(clip, "+eFiE"), "[lR }");
          }
        } else {
          return get(read(clip, "+eFiE"), "1fsHM");
        }
      } else {
        t1 = call(read(clip, "Math"), "ceil", r2) == r2;
        s0 = t1;
        if (t1) {
          s0 = callValue(read(clip, "isFinite"), r2);
        }
        if (s0) {
          return get(read(clip, "+eFiE"), "}E_]");
        } else {
          return get(read(clip, "+eFiE"), "1+cdJ(");
        }
      }
    });
    set(r0, "18wU*", function f29() {
      return create(get(read(clip, "_global"), "Object"));
    });
    set(r0, " }ng5(", function f30(r2, r3) {
      let r4;
      r4 = { "__proto__": get(r2, "prototype"), "__constructor__": r2 };
      call(r2, "apply", r4, r3);
      return r4;
    });
    set(r0, "5sgUD(", function f31(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f32(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f33(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f34(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f35(r2) {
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
    set(r0, "++,6L(", function f36(r2) {
      return get(r2, "7wz-a");
    });
    set(r0, "*GzG8", function f37(r2) {
      let r3, s0;
      r3 = read(clip, call(r2, "join", "."));
      s0 = r3 == null;
      if (r3 != null) {
        s0 = get(r3, "-+*;G") == null;
      }
      if (s0) {
        return null;
      } else {
        return r3;
      }
    });
    set(r0, "9h6 t", function f38(r2) {
      let r3, s0;
      r3 = read(clip, call(r2, "join", "."));
      s0 = r3 == null;
      if (r3 != null) {
        s0 = get(r3, ",Wsq6") == null;
      }
      if (s0) {
        return null;
      } else {
        return r3;
      }
    });
    set(r0, "8f+SJ", function f39(r2, r3) {
      set(r2, "__proto__", r3);
    });
    set(r0, ")otIJ", function f40(r2) {
      let t1, s0;
      t1 = get(r2, "call") == get(get(read(clip, "_global"), "Function"), "call");
      s0 = t1;
      if (t1) {
        s0 = get(r2, "-+*;G") == null;
      }
      return s0;
    });
    set(r0, "7t4B (", function f41(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f42(r2) {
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
      r4 = call(read(clip, "96nT}"), "++,6L(", r2);
      if (r4 != null) {
        call(read(clip, "96nT}"), "8f+SJ", r3, r4);
      }
      return r3;
    });
    t15 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t15, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "[8X6+"), "3[4k{");
    t16 = namesOf(r2);
    s0 = t16;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t17 = namesOf(r2);
    s0 = t17;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t18 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t18, ",u,B", r1);
    r2 = get(get(read(clip, "_global"), "[8X6+"), ",u,B");
    t19 = namesOf(r2);
    s0 = t19;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f43() {
      set(this, "-iB=", call(get(get(read(clip, "*r"), "+-(0"), "6QA"), "18wU*", get(read(clip, "44{N"), "3O*F2")));
    };
    write(clip, "0,k", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["0,k"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "9I*", null);
    set(r1, ",vZ9+", null);
    set(r1, "*B", null);
    set(r1, "},J2", function f44(r2) {
      let r3;
      r3 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      return !(amount(get(r3, "(")) > amount(get(read(clip, "0,k"), "72}8I(")));
    });
    set(r1, "77ldJ(", function f45(r2, r3) {
      let t1, t2, t3;
      t1 = call(read(clip, "3Wt"), "9n6", r3);
      t2 = call(read(clip, "3Wt"), "9n6", r2);
      t3 = get(this, "9I*");
      return call(this, "},J2", call(t3, "getPixel32", t2, t1));
    });
    set(r1, "{}B5", function f46(r2) {
      let r3, r4, r5, t1, t2, t3, t4, t5, r6;
      set(this, "*B", r2);
      r3 = call(get(get(read(clip, "*r"), "+-(0"), "6QA"), "*=_p_", "mcLevel", get(read(clip, "44{N"), ";B2p1"));
      call(r3, "gotoAndStop", add(get(this, "*B"), 1));
      set(this, "8Uuv", []);
      r4 = 0;
      r5 = 2;
      while (amount(r4) < amount(r5)) {
        turn();
        r6 = call(read(clip, "96nT}"), "+Da3+", r3, "$p" + toText(r4));
        call(get(this, "8Uuv"), "push", [get(r6, "_x"), get(r6, "_y")]);
        set(r6, "_visible", false);
        r4 = +amount(r4) + 1;
      }
      t1 = call(read(clip, "3Wt"), "9n6", get(r3, "_height"));
      t2 = call(read(clip, "3Wt"), "9n6", get(r3, "_width"));
      t3 = get(get(read(clip, "flash"), "display"), "BitmapData");
      set(this, "9I*", create(t3, t2, t1, true, 0));
      t4 = create(get(get(read(clip, "flash"), "geom"), "Matrix"));
      t5 = get(this, "9I*");
      call(t5, "draw", r3, t4, null, null, null, null);
      call(r3, "removeMovieClip");
      call(get(this, "-iB="), "attachBitmap", get(this, "9I*"), 0);
    });
    set(r1, "7wWVC(", function f47(r2, r3, r4, r5, r6) {
      let r7, r8;
      r7 = call(get(get(read(clip, "*r"), "+-(0"), "6QA"), "*=_p_", r2, get(read(clip, "44{N"), ";B2p1"));
      if (r5 == null) {
        r5 = 1;
      }
      if (r6 == null) {
        r6 = 1;
      }
      r8 = create(get(get(read(clip, "flash"), "geom"), "Matrix"));
      call(r8, "scale", r5, r6);
      call(r8, "translate", r3, r4);
      call(get(this, "9I*"), "draw", r7, r8, null, "erase");
      call(r7, "removeMovieClip");
    });
    set(r1, "(CHri", function f48() {
      let r2, r3, r4;
      r2 = amount(get(get(get(read(clip, "*r"), "+-(0"), "-iB="), "_xmouse")) - amount(get(read(clip, "*r"), "=OA")) * 0.5;
      r3 = amount(get(get(get(read(clip, "*r"), "+-(0"), "-iB="), "_ymouse")) - amount(get(read(clip, "*r"), "=OA")) * 0.5;
      r4 = 0.1;
      set(get(this, "-iB="), "_x", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", amount(get(read(clip, "*r"), "=OA")) - amount(get(get(this, "9I*"), "width")), amount(get(get(this, "-iB="), "_x")) - amount(r2) * amount(r4), 0));
      set(get(this, "-iB="), "_y", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", amount(get(read(clip, "*r"), "*OA")) - amount(get(get(this, "9I*"), "height")), amount(get(get(this, "-iB="), "_y")) - amount(r3) * amount(r4), 0));
    });
    set(r1, "-iB=", null);
    set(r1, "58rO6", function f49() {
      let r2, r3, r4;
      if (get(this, ",vZ9+") != null) {
        r2 = amount(get(read(clip, "*r"), "=OA")) * 0.5 - amount(get(get(this, ",vZ9+"), "((")) - amount(get(get(this, "-iB="), "_x"));
        r3 = amount(get(read(clip, "*r"), "*OA")) * 0.5 - amount(get(get(this, ",vZ9+"), ")(")) - amount(get(get(this, "-iB="), "_y"));
        r4 = 0.5;
        set(get(this, "-iB="), "_x", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", amount(get(read(clip, "*r"), "=OA")) - amount(get(get(this, "9I*"), "width")), add(get(get(this, "-iB="), "_x"), amount(r2) * amount(r4)), 0));
        set(get(this, "-iB="), "_y", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", amount(get(read(clip, "*r"), "*OA")) - amount(get(get(this, "9I*"), "height")), add(get(get(this, "-iB="), "_y"), amount(r3) * amount(r4)), 0));
      }
    });
    set(r1, "8Uuv", null);
    r0 = function f50() {
      set(this, ")", "");
    };
    write(clip, "[vXe-", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["[vXe-"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "*](", function f51(r2) {
      set(this, ")", add(get(this, ")"), call(get(read(clip, "[8X6+"), "7]AJ"), "7JvLS", r2, "")));
    });
    set(r1, "5b)fM", function f52(r2) {
      set(this, ")", add(get(this, ")"), call(read(clip, "String"), "fromCharCode", r2)));
    });
    set(r1, "]}gvR", function f53(r2, r3, r4) {
      set(this, ")", add(get(this, ")"), call(r2, "substr", r3, r4)));
    });
    set(r1, ")", null);
    set(r1, "toString", function f54() {
      return get(this, ")");
    });
    t20 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t20, "0000", r1);
    r2 = get(get(read(clip, "_global"), "[8X6+"), "0000");
    t21 = namesOf(r2);
    s0 = t21;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f55() {
    };
    write(clip, "*r", r0);
    set(r0, "}CcnK(", ["*r"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, ",Wsq6", ["[Zk"]);
    set(r0, "-5;Q", function f56(r2) {
      let t1;
      t1 = ["-5;Q", r2];
      set(t1, "+E4qB", this);
      return t1;
    });
    set(r0, "1U*qg", function f57(r2, r3) {
      let t1;
      t1 = ["1U*qg", r2, r3];
      set(t1, "+E4qB", this);
      return t1;
    });
    t22 = [" mx1c"];
    set(t22, "+E4qB", r0);
    set(r0, " mx1c", t22);
    r0 = function f58(r3) {
      set(this, "0P", 0);
      set(this, "1P", 0);
      set(this, "5R", 0);
      set(this, "6R", 0);
      callSuper(f58, this, r3);
    };
    write(clip, "8ko", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["8ko"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", get(get(read(clip, "9K"), "53kZ-("), "-0]rl"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), "-0]rl"));
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "6,Ld)(", function f59(r2, r3) {
      let r4, r5, r6;
      r4 = call(read(clip, "Math"), "sqrt", amount(get(this, "[b")) * amount(get(this, "[b")) + amount(get(this, "]b")) * amount(get(this, "]b")));
      r2 = call(this, " Sk9H(", r2, r3);
      r5 = call(read(clip, "Math"), "cos", r2);
      r6 = call(read(clip, "Math"), "sin", r2);
      set(this, "[b", amount(r5) * amount(r4));
      set(this, "]b", amount(r6) * amount(r4));
      call(this, "[{Ws7(");
      call(this, "09uM1(", r2, r3);
    });
    set(r1, " Sk9H(", function f60(r2, r3) {
      let r4, r5, r6, r7;
      r4 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r3) - amount(r2), 3.14);
      r5 = call(read(clip, "Math"), "cos", r4);
      r6 = call(read(clip, "Math"), "sin", r4);
      r7 = call(read(clip, "Math"), "atan2", r6, 0 - amount(r5));
      return call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r3) - amount(r7), 3.14);
    });
    set(r1, "-lH+", function f61() {
      let t1, s0;
      for (;;) {
        turn();
        t1 = call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", get(this, "5R"), add(get(this, "6R"), 1));
        s0 = t1;
        if (t1) {
          s0 = amount(get(this, "6R")) < amount(get(get(get(get(read(clip, "*r"), "+-(0"), "(KA"), "9I*"), "height"));
        }
        if (s0) {
          set(this, "6R", +amount(get(this, "6R")) + 1);
        } else {
          return;
        }
      }
    });
    set(r1, "4x;-", function f62() {
      let r2, t1, s0, t2, t3, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, t4, t5, t6, r13, t7, t8, r14, r15, r16;
      set(this, ")9 9", 1);
      r2 = 0;
      call(this, "[{Ws7(");
      while (amount(get(this, ")9 9")) > 0) {
        turn();
        t1 = amount(get(this, "0P")) < 0;
        s0 = t1;
        if (!t1) {
          t2 = amount(get(this, "0P")) > 1;
          s0 = t2;
          if (!t2) {
            t3 = amount(get(this, "1P")) < 0;
            s0 = t3;
            if (!t3) {
              s0 = amount(get(this, "1P")) > 1;
            }
          }
        }
        if (s0) {
          call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "decal error!", { "methodName": "fly2", "className": "Pix", "lineNumber": 64, "fileName": "Pix.hx" });
          call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "ox: " + toText(get(this, "0P")), { "methodName": "fly2", "className": "Pix", "lineNumber": 65, "fileName": "Pix.hx" });
          call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "oy: " + toText(get(this, "1P")), { "methodName": "fly2", "className": "Pix", "lineNumber": 66, "fileName": "Pix.hx" });
          return undefined;
        } else {
          r3 = null;
          r4 = null;
          r5 = 0;
          r6 = 0;
          if (amount(get(this, ";KO")) > 0) {
            r3 = (1 - amount(get(this, "0P"))) / amount(get(this, ";KO"));
            r5 = 1;
          } else if (amount(get(this, ";KO")) < 0) {
            r3 = amount(get(this, "0P")) / amount(get(this, ";KO"));
            r5 = -1;
          } else {
            r3 = 1;
          }
          if (amount(get(this, "=KO")) > 0) {
            r4 = (1 - amount(get(this, "1P"))) / amount(get(this, "=KO"));
            r6 = 1;
          } else if (amount(get(this, "=KO")) < 0) {
            r4 = amount(get(this, "1P")) / amount(get(this, "=KO"));
            r6 = -1;
          } else {
            r4 = 1;
          }
          r7 = null;
          r8 = call(read(clip, "Math"), "abs", r3);
          r9 = call(read(clip, "Math"), "abs", r4);
          r10 = true;
          if (amount(r8) < amount(r9)) {
            r7 = r8;
            r6 = 0;
          } else {
            r7 = r9;
            r5 = 0;
          }
          if (!(amount(r7) < amount(get(this, ")9 9")))) {
            r7 = get(this, ")9 9");
            r10 = false;
          }
          set(this, "0P", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0, add(get(this, "0P"), amount(get(this, ";KO")) * amount(r7)), 1));
          set(this, "1P", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0, add(get(this, "1P"), amount(get(this, "=KO")) * amount(r7)), 1));
          set(this, ")9 9", amount(get(this, ")9 9")) - amount(r7));
          if (r10) {
            s0 = r5 == 0;
            if (r5 == 0) {
              s0 = r6 == 0;
            }
            if (s0) {
              call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "Oh mon dieu, c'est affreux!", { "methodName": "fly2", "className": "Pix", "lineNumber": 121, "fileName": "Pix.hx" });
            }
            r11 = call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", add(get(this, "5R"), r5), add(get(this, "6R"), r6));
            if (!r11) {
              r12 = call(read(clip, "Math"), "atan2", get(this, "=KO"), get(this, ";KO"));
              t4 = { ")(": r6, "((": r5 };
              t5 = call(read(clip, "3Wt"), "9n6", get(this, ")("));
              t6 = call(read(clip, "3Wt"), "9n6", get(this, "(("));
              r13 = call(this, "}Q)0u", t6, t5, t4, 4);
              t7 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r13) - amount(r12), 3.14);
              t8 = read(clip, "Math");
              r14 = call(t8, "abs", t7);
              if (amount(r14) > 1.57) {
                r11 = true;
              } else {
                call(this, "6,Ld)(", r12, r13);
                r15 = call(read(clip, "Math"), "max", 0, 1 - (amount(r14) / 1.57 * 0.8 + 0.5));
                r16 = call(read(clip, "Math"), "pow", get(read(clip, "8ko"), "(L0l+"), r15);
                set(this, "[b", amount(get(this, "[b")) * amount(r16));
                set(this, "]b", amount(get(this, "]b")) * amount(r16));
                call(this, "[{Ws7(");
              }
            }
            if (r11) {
              set(this, "5R", add(get(this, "5R"), r5));
              set(this, "6R", add(get(this, "6R"), r6));
              set(this, "0P", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0, amount(get(this, "0P")) - amount(r5), 1));
              set(this, "1P", call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0, amount(get(this, "1P")) - amount(r6), 1));
            }
          }
        }
      }
      call(this, "4u=dZ");
    });
    set(r1, "}Q)0u", function f63(r2, r3, r4, r5) {
      let r6, r7, r8, r9, r10, r11, r12, r13, r14, r15, r16, r17;
      r6 = [[get(r4, "(("), get(r4, ")(")]];
      r7 = 0;
      r8 = 2;
      while (amount(r7) < amount(r8)) {
        turn();
        r9 = r2;
        r10 = r3;
        r11 = { ")(": get(r4, ")("), "((": get(r4, "((") };
        r12 = amount(r7) * 2 - 1;
        r13 = 0;
        r14 = r5;
        while (amount(r13) < amount(r14)) {
          turn();
          r15 = call(this, "(VKB", r11, r12);
          r16 = add(r9, get(r15, "(("));
          r17 = add(r10, get(r15, ")("));
          if (call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", r16, r17)) {
            if (call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", add(r16, get(r11, "((")), add(r17, get(r11, ")(")))) {
              r9 = add(r16, get(r11, "(("));
              r10 = add(r17, get(r11, ")("));
              r11 = call(this, "(VKB", r11, 0 - amount(r12));
            } else {
              r9 = r16;
              r10 = r17;
            }
          } else {
            r11 = r15;
          }
          call(r6, "push", [get(r11, "(("), get(r11, ")(")]);
          r13 = +amount(r13) + 1;
        }
        r7 = +amount(r7) + 1;
      }
      r7 = 0;
      r8 = 0;
      r9 = 0;
      r10 = get(r6, "length");
      while (amount(r9) < amount(r10)) {
        turn();
        r11 = get(r6, r9);
        r7 = add(r7, get(r11, 0));
        r8 = add(r8, get(r11, 1));
        r9 = +amount(r9) + 1;
      }
      return call(read(clip, "Math"), "atan2", r8, r7);
    });
    set(r1, "*B", null);
    set(r1, "09uM1(", function f64(r2, r3) {
    });
    set(r1, "0P", null);
    set(r1, "1P", null);
    set(r1, ")9 9", null);
    set(r1, "5R", null);
    set(r1, "6R", null);
    set(r1, "(j;o7", function f65(r2, r3) {
      set(this, "5R", r2);
      set(this, "6R", r3);
      call(this, "4u=dZ");
    });
    set(r1, "(VKB", function f66(r2, r3) {
      return { ")(": amount(get(r2, "((")) * amount(r3), "((": (0 - amount(get(r2, ")("))) * amount(r3) };
    });
    set(r1, "87vE7(", function f67() {
      callSuperMethod(f67, this, "87vE7(");
    });
    set(r1, "4u=dZ", function f68() {
      set(this, "((", add(get(this, "5R"), get(this, "0P")));
      set(this, ")(", add(get(this, "6R"), get(this, "1P")));
      callSuperMethod(f68, this, "4u=dZ");
    });
    set(r1, "[{Ws7(", function f69() {
      set(this, ";KO", get(this, "[b"));
      set(this, "=KO", get(this, "]b"));
    });
    set(r1, ";KO", null);
    set(r1, "=KO", null);
    set(r1, "[b", null);
    set(r1, "]b", null);
    r0 = function f70(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["-UHXC"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "1ll a", function f71() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f72() {
      let t1;
      t1 = get(this, "9]A");
      set(this, "9]A", +amount(get(this, "9]A")) + 1);
      return t1;
    });
    r0 = create(read(clip, "Object"));
    write(clip, ")qF[", r0);
    set(r0, ",Wsq6", [")qF["]);
    t23 = ["4{_"];
    set(t23, "+E4qB", r0);
    set(r0, "4{_", t23);
    t24 = [")GvR ("];
    set(t24, "+E4qB", r0);
    set(r0, ")GvR (", t24);
    t25 = [";9tAL"];
    set(t25, "+E4qB", r0);
    set(r0, ";9tAL", t25);
    r0 = function f73(r3) {
      callSuper(f73, this, r3);
      set(this, "=kIA", get(read(clip, ")qF["), ")GvR ("));
      set(this, "(KpGn", 0.3);
      set(this, "]J", 0);
      set(this, "1,gsi", [[0, -1], [1, 12], [2, 0]]);
    };
    write(clip, "=3+P", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["=3+P"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", read(clip, "8ko"));
    extend(r0, read(clip, "8ko"));
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "7Z(", function f74() {
      let r2;
      r2 = get(this, "5RCE");
      if (r2 == 0) {
        call(this, "9TL3");
      } else {
        call(this, ",cqp5");
      }
    });
    set(r1, ";8,PR", null);
    set(r1, "505t0", function f75() {
      if (get(this, "=kIA") == get(read(clip, ")qF["), ")GvR (")) {
        if (get(this, "6l7f2(") != 0) {
          if (call(get(read(clip, "flash"), "Key"), "isDown", get(get(read(clip, "flash"), "Key"), "LEFT"))) {
            call(this, "+A}D", -1);
            return;
          } else if (call(get(read(clip, "flash"), "Key"), "isDown", get(get(read(clip, "flash"), "Key"), "RIGHT"))) {
            call(this, "+A}D", 1);
          } else if (call(get(read(clip, "flash"), "Key"), "isDown", get(get(read(clip, "flash"), "Key"), "UP"))) {
            call(this, "*uJPX", -1);
          } else if (call(get(read(clip, "flash"), "Key"), "isDown", get(get(read(clip, "flash"), "Key"), "DOWN"))) {
            call(this, "*uJPX", 1);
          } else if (call(get(read(clip, "flash"), "Key"), "isDown", get(get(read(clip, "flash"), "Key"), "SPACE"))) {
            call(this, "7Z(");
          }
        } else {
          call(this, ";ptpb");
          return undefined;
        }
      }
    });
    set(r1, ";ptpb", function f76() {
      let t1, t2;
      t1 = call(read(clip, "[Zk"), "1U*qg", get(this, "*B"), get(this, "7D="));
      t2 = read(clip, "}-VbH");
      call(t2, ",XIj,", t1);
      set(get(read(clip, "*r"), "+-(0"), "=kIA", 1);
      call(this, "2a[b;(");
    });
    set(r1, "8p4x", null);
    set(r1, " S59K(", function f77() {
      return 1.57 - amount(get(this, "6g,A")) * 1.57 + amount(get(this, "]J")) * 0.01 * amount(get(this, "6g,A"));
    });
    set(r1, "*B", null);
    set(r1, "0fLoh", function f78(r2) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", 0, add(get(this, "6l7f2("), r2));
      t2 = read(clip, "3Wt");
      set(this, "6l7f2(", call(t2, "9n6", t1));
      set(get(get(this, "-]e9-"), "bar"), "_xscale", get(this, "6l7f2("));
    });
    set(r1, "}-B2", function f79(r2) {
      let r3;
      set(this, "*B", r2);
      r3 = get(get(get(get(read(clip, "*r"), "+-(0"), "(KA"), "8Uuv"), get(this, "*B"));
      set(this, "5R", call(read(clip, "3Wt"), "9n6", get(r3, 0)));
      set(this, "6R", call(read(clip, "3Wt"), "9n6", get(r3, 1)));
      call(this, "-lH+");
      call(this, "4u=dZ");
    });
    set(r1, "{+Sn=", function f80() {
      set(this, "-]e9-", call(get(get(read(clip, "*r"), "+-(0"), "6QA"), "*=_p_", "mcInterface", get(read(clip, "44{N"), "4QvZJ")));
      set(get(this, "-]e9-"), "_y", get(read(clip, "*r"), "*OA"));
      set(get(this, "-]e9-"), "dm", create(get(read(clip, "9K"), "+7U K"), get(this, "-]e9-")));
      call(this, ")p5}4(");
    });
    set(r1, "5Hy6b", function f81(r2) {
      let r3, r4;
      set(this, "=kIA", r2);
      r3 = get(this, "=kIA");
      r4 = get(r3, 0);
      if (r4 !== ")GvR (") {
        if (r4 !== "4{_") {
        }
      }
    });
    set(r1, "=0{7b", function f82() {
      call(this, "{+Sn=");
      set(this, "7D=", []);
      set(this, "6l7f2(", 100);
      call(this, "0fLoh", 0);
      set(get(get(read(clip, "*r"), "+-(0"), "(KA"), ",vZ9+", this);
      call(this, "71FR8", 0);
    });
    set(r1, "-]e9-", null);
    set(r1, "9TL3", function f83() {
      let r2;
      call(this, "{pzuV");
      r2 = call(this, " S59K(");
      set(this, "[b", amount(call(read(clip, "Math"), "cos", r2)) * 7);
      set(this, "]b", amount(call(read(clip, "Math"), "sin", r2)) * 7);
      set(this, "=kIA", get(read(clip, ")qF["), "4{_"));
      call(this, "0fLoh", -20);
      if (get(get(read(clip, "*r"), "+-(0"), "=kIA") != 3) {
        call(get(this, "7D="), "push", [3]);
      }
      call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "joueur[" + toText(get(this, "*B")) + "] saute en " + toText(r2), { "methodName": "jump", "className": "Hero", "lineNumber": 206, "fileName": "Hero.hx" });
    });
    set(r1, "7D=", null);
    set(r1, "]J", null);
    set(r1, "1uiBB", null);
    set(r1, "*uJPX", function f84(r2) {
      let r3, t1, t2, r4;
      r3 = 150;
      t1 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "2K", 0 - amount(r3), add(get(this, "]J"), 10 * amount(r2)), r3);
      t2 = read(clip, "3Wt");
      set(this, "]J", call(t2, "9n6", t1));
      call(this, "]zT+{");
      if (get(get(read(clip, "*r"), "+-(0"), "=kIA") != 3) {
        r4 = get(get(this, "7D="), amount(get(get(this, "7D="), "length")) - 1);
        if (get(r4, 0) != 1) {
          r4 = [1, 0];
          call(get(this, "7D="), "push", r4);
        }
        set(r4, 1, get(this, "]J"));
      }
    });
    set(r1, "6l7f2(", null);
    set(r1, "8A1T3(", function f85() {
      let r2, t1, t2;
      r2 = create(read(clip, "2C0["));
      set(r2, "-fRSr", true);
      t1 = call(read(clip, "3Wt"), "9n6", amount(get(this, ")(")) - 5);
      t2 = call(read(clip, "3Wt"), "9n6", get(this, "(("));
      call(r2, "(j;o7", t2, t1);
      set(r2, "9O*r", call(this, " S59K("));
      call(r2, "4u=dZ");
      return r2;
    });
    set(r1, "09uM1(", function f86(r2, r3) {
      let r4;
      r4 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", 1.57 - amount(r3), 3.14);
      if (amount(call(read(clip, "Math"), "abs", r4)) < 1) {
        set(this, ")9 9", 0);
        set(this, "[b", 0);
        set(this, "]b", 0);
        set(this, "=kIA", get(read(clip, ")qF["), ")GvR ("));
      }
    });
    set(r1, ")Qn[j", function f87() {
      let r2, r3, r4, r5, r6, r7, t1, t2;
      label1: {
        if (get(get(this, ";8,PR"), "length") == 2) {
          r2 = 20;
          r3 = get(get(this, ";8,PR"), 1);
          r4 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(get(this, "]J")) - amount(r3), 314);
          r5 = 0;
          r6 = add(r2, 1);
          for (;;) {
            turn();
            if (amount(r5) < amount(r6)) {
              r7 = amount(r5) / amount(r2);
              t1 = call(read(clip, "3Wt"), "9n6", add(r3, amount(r7) * amount(r4)));
              t2 = get(this, ";8,PR");
              call(t2, "push", t1);
              r5 = +amount(r5) + 1;
            } else {
              break label1;
            }
          }
        } else {
          set(this, "]J", call(get(this, ";8,PR"), "pop"));
          call(this, "*uJPX", 0);
          if (get(get(this, ";8,PR"), "length") == 2) {
            set(this, ";8,PR", null);
          }
        }
      }
    });
    set(r1, "=wEgX", function f88() {
      if (get(get(this, ";8,PR"), 1) == null) {
        call(this, "9TL3");
        set(get(this, ";8,PR"), 1, 1);
      } else if (get(this, "=kIA") == get(read(clip, ")qF["), ")GvR (")) {
        set(this, ";8,PR", null);
      }
    });
    set(r1, ",0ET0", function f89() {
      let r2, r3;
      if (get(this, ";8,PR") == null) {
        if (get(get(this, "7D="), "length") == 0) {
          call(get(read(clip, "*r"), "+-(0"), "(dm3b");
          return;
        } else {
          set(this, ";8,PR", call(get(this, "7D="), "shift"));
        }
      } else {
        r2 = get(get(this, ";8,PR"), 0);
        r3 = r2;
        if (r3 == 0) {
          call(this, "07hWX");
        } else if (r3 == 1) {
          call(this, ")Qn[j");
        } else if (r3 == 2) {
          call(this, "07hWX");
        } else if (r3 == 3) {
          call(this, "=wEgX");
        }
      }
    });
    set(r1, "07hWX", function f90() {
      call(this, "+A}D", amount(get(get(this, ";8,PR"), 0)) - 1);
      set(get(this, ";8,PR"), 1, +amount(get(get(this, ";8,PR"), 1)) - 1);
      if (get(get(this, ";8,PR"), 1) == 0) {
        set(this, ";8,PR", null);
      }
    });
    set(r1, "{pzuV", function f91() {
      if (get(this, "1uiBB") != null) {
        call(get(this, "1uiBB"), "removeMovieClip");
        set(this, "1uiBB", null);
      }
    });
    set(r1, "2a[b;(", function f92() {
      call(get(this, "-]e9-"), "removeMovieClip");
    });
    set(r1, "71FR8", function f93(r2) {
      let r3;
      set(get(get(this, "(,KsC"), get(this, "5RCE")), "filters", []);
      set(this, "5RCE", r2);
      r3 = get(get(this, "(,KsC"), r2);
      set(r3, "filters", []);
      call(get(get(read(clip, "9K"), "53kZ-("), "+43N"), "1U;0", r3, 10, 1, 16777215);
    });
    set(r1, "6g,A", null);
    set(r1, "8D5}=(", function f94(r2) {
      set(this, "6g,A", r2);
      set(get(this, "-iB="), "_xscale", amount(r2) * 100);
    });
    set(r1, ",cqp5", function f95() {
      let r2, r3, r4;
      r2 = get(get(this, "1,gsi"), get(this, "5RCE"));
      if (get(r2, 1) != 0) {
        if (amount(get(r2, 1)) > 0) {
          set(r2, 1, +amount(get(r2, 1)) - 1);
        }
        r3 = get(this, "5RCE");
        if (r3 == 1) {
          r4 = call(this, "8A1T3(");
          call(r4, "]Wnh_", 14);
          set(r4, "(KpGn", 0.5);
          set(r4, "-Ep_*", 0);
          set(r4, "[DOSK", 40);
          set(get(get(read(clip, "*r"), "+-(0"), "(KA"), ",vZ9+", r4);
        }
        set(this, "=kIA", get(read(clip, ")qF["), ";9tAL"));
      } else {
        return undefined;
      }
    });
    set(r1, "=kIA", null);
    set(r1, "87vE7(", function f96() {
      let r3, r4;
      callSuperMethod(f96, this, "87vE7(");
      r3 = get(this, "=kIA");
      r4 = get(r3, 0);
      if (r4 !== ")GvR (") {
        if (r4 === "4{_") {
          set(this, "]b", add(get(this, "]b"), get(this, "(KpGn")));
          call(this, "4x;-");
        } else if (r4 === ";9tAL") {
          if (get(get(get(read(clip, "*r"), "+-(0"), "2xEr8"), "length") == 0) {
            set(this, "}V--k", 20);
            set(this, "=kIA", get(read(clip, ")qF["), ")GvR ("));
          }
        }
      }
    });
    set(r1, "]zT+{", function f97() {
      let r2, r3;
      if (get(this, "1uiBB") == null) {
        set(this, "1uiBB", call(get(get(read(clip, "*r"), "+-(0"), "32"), "*=_p_", "mcCross", get(read(clip, "44{N"), "+WG+2")));
      }
      r2 = 30;
      r3 = call(this, " S59K(");
      set(get(this, "1uiBB"), "_x", add(get(this, "(("), amount(call(read(clip, "Math"), "cos", r3)) * amount(r2)));
      set(get(this, "1uiBB"), "_y", add(get(this, ")("), amount(call(read(clip, "Math"), "sin", r3)) * amount(r2)));
    });
    set(r1, ")p5}4(", function f98() {
      let r2, r3, r4, r5, r6, r7;
      call(get(get(this, "-]e9-"), "dm"), "18wU*", 0);
      set(this, "(,KsC", []);
      r2 = 0;
      r3 = get(get(this, "1,gsi"), "length");
      while (amount(r2) < amount(r3)) {
        turn();
        r4 = get(get(this, "1,gsi"), r2);
        r5 = call(get(get(this, "-]e9-"), "dm"), "*=_p_", "mcWeaponIcon", 0);
        set(r5, "_x", 109 + 14 * amount(r2));
        set(r5, "_y", -15);
        call(r5, "gotoAndStop", add(get(r4, r2), 1));
        if (get(r4, 1) == 0) {
          set(r5, "_alpha", 20);
        } else {
          r6 = this;
          r7 = r2;
          set(r5, "onPress", callValue(function f99(v1_7, v2_K) {
            return function f100() {
              call(v2_K, "71FR8", v1_7);
            };
          }, r7, r6));
        }
        call(get(this, "(,KsC"), "push", r5);
        r2 = +amount(r2) + 1;
      }
    });
    set(r1, "}V--k", null);
    set(r1, "+A}D", function f101(r2) {
      let r3, r4, r5, r6;
      label3: {
        call(this, "{pzuV");
        set(this, "5R", add(get(this, "5R"), r2));
        call(this, "0fLoh", -1);
        r3 = true;
        if (call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", get(this, "5R"), get(this, "6R"))) {
          if (call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", get(this, "5R"), add(get(this, "6R"), 1))) {
            r4 = true;
            r5 = 1;
            r6 = get(read(clip, "=3+P"), "+fSN");
            while (amount(r5) < amount(r6)) {
              turn();
              if (call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", get(this, "5R"), add(add(get(this, "6R"), r5), 1))) {
                r5 = +amount(r5) + 1;
              } else {
                set(this, "6R", add(get(this, "6R"), r5));
                r4 = false;
                break;
              }
            }
            if (r4) {
              set(this, "=kIA", get(read(clip, ")qF["), "4{_"));
            }
          }
        } else {
          r3 = false;
          r4 = 1;
          r5 = get(read(clip, "=3+P"), "0BPxA");
          for (;;) {
            turn();
            if (amount(r4) < amount(r5)) {
              if (call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "77ldJ(", get(this, "5R"), amount(get(this, "6R")) - amount(r4))) {
                set(this, "6R", amount(get(this, "6R")) - amount(r4));
                r3 = true;
                break label3;
              } else {
                r4 = +amount(r4) + 1;
              }
            } else {
              break label3;
            }
          }
        }
      }
      if (r3) {
        if (get(get(read(clip, "*r"), "+-(0"), "=kIA") != 3) {
          r4 = get(get(this, "7D="), amount(get(get(this, "7D="), "length")) - 1);
          if (amount(get(r4, 0)) - 1 != r2) {
            r4 = [add(r2, 1), 0];
            call(get(this, "7D="), "push", r4);
          }
          set(r4, 1, +amount(get(r4, 1)) + 1);
        }
        call(this, "8D5}=(", r2);
      } else {
        call(this, "0fLoh", 1);
        set(this, "5R", amount(get(this, "5R")) - amount(r2));
      }
      call(this, "4u=dZ");
    });
    set(r1, "(,KsC", null);
    set(r1, "1,gsi", null);
    set(r1, "(KpGn", null);
    set(r1, "9d", null);
    set(r1, "5RCE", null);
    r0 = function f102() {
      let r3;
      call(get(get(read(clip, "*r"), "+-(0"), "2xEr8"), "push", this);
      r3 = call(get(get(read(clip, "*r"), "+-(0"), "32"), "*=_p_", "mcShot", get(read(clip, "44{N"), "8Z=cb"));
      callSuper(f102, this, r3);
      set(this, "9O*r", 0);
      set(this, "}Yax5", 0);
      set(this, "(KpGn", 0);
      set(this, "-Ep_*", 0);
      set(this, "[DOSK", 50);
    };
    write(clip, "2C0[", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["2C0["]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", read(clip, "8ko"));
    extend(r0, read(clip, "8ko"));
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "9O*r", null);
    set(r1, "*]Q5}", null);
    set(r1, ";-[;H", function f103() {
      let r2;
      r2 = amount(get(this, "[DOSK")) * 2 / 100;
      call(get(get(read(clip, "*r"), "+-(0"), "(KA"), "7wWVC(", "mcHoleRound", get(this, "5R"), get(this, "6R"), r2, r2);
      set(get(get(read(clip, "*r"), "+-(0"), "(KA"), ",vZ9+", get(this, "961I3"));
      call(this, "9T54");
    });
    set(r1, "-fRSr", null);
    set(r1, "9T54", function f104() {
      call(get(get(read(clip, "*r"), "+-(0"), "2xEr8"), "remove", this);
      callSuperMethod(f104, this, "9T54");
    });
    set(r1, "09uM1(", function f105(r2, r3) {
      let r4;
      r4 = get(this, "-Ep_*");
      if (r4 == 0) {
        call(this, ";-[;H");
      }
    });
    set(r1, "{BxJE(", function f106() {
      set(this, "9O*r", call(read(clip, "Math"), "atan2", get(this, "]b"), get(this, "[b")));
      set(get(this, "-iB="), "_rotation", amount(get(this, "9O*r")) / 0.0174);
    });
    set(r1, "961I3", null);
    set(r1, "[DOSK", null);
    set(r1, "7M9bQ", function f107(r2) {
      set(this, "9O*r", r2);
      call(this, ",43dZ");
    });
    set(r1, "]Wnh_", function f108(r2) {
      set(this, "}Yax5", r2);
      call(this, ",43dZ");
    });
    set(r1, "-Ep_*", null);
    set(r1, "}Yax5", null);
    set(r1, "87vE7(", function f109() {
      callSuperMethod(f109, this, "87vE7(");
      if (get(this, "-fRSr")) {
        call(this, "{BxJE(");
      }
      call(this, "4x;-");
      call(read(clip, "}-VbH"), "0oxy3", get(this, "[b"));
      call(read(clip, "}-VbH"), "0oxy3", get(this, "]b"));
      set(this, "]b", add(get(this, "]b"), get(this, "(KpGn")));
      set(this, "[b", amount(get(this, "[b")) * amount(get(read(clip, "2C0["), "9ORe0(")));
      set(this, "]b", amount(get(this, "]b")) * amount(get(read(clip, "2C0["), "9ORe0(")));
    });
    set(r1, ",43dZ", function f110() {
      set(this, "[b", amount(call(read(clip, "Math"), "cos", get(this, "9O*r"))) * amount(get(this, "}Yax5")));
      set(this, "]b", amount(call(read(clip, "Math"), "sin", get(this, "9O*r"))) * amount(get(this, "}Yax5")));
    });
    set(r1, "(KpGn", null);
    r0 = function f111() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "}CcnK(", ["9K", "53kZ-(", "73m"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r0, "2K", function f112(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f113(r2, r3) {
      while (amount(r2) > amount(r3)) {
        turn();
        r2 = amount(r2) - amount(r3);
      }
      while (amount(r2) < 0) {
        turn();
        r2 = add(r2, r3);
      }
      return r2;
    });
    set(r0, "0Yj1", function f114(r2, r3) {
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
    r0 = function f115() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "}CcnK(", ["9K", "53kZ-(", "0[Y"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r0, "{SXC{", function f116(r2) {
      return { ")": r2 & 255, "0": r2 >> 8 & 255, "=": r2 >> 16 };
    });
    set(r0, "4bfMH(", function f117(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f118(r2) {
      return { ")": r2 & 255, "0": r2 >> 8 & 255, "=": r2 >> 16 & 255, "(": r2 >>> 24 };
    });
    set(r0, "{mMU7(", function f119(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f120(r2, r3, r4) {
      let r5, r6, r7, r8;
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r4);
      r6 = create(get(read(clip, "flash"), "Color"), r2);
      r7 = amount(r3) / 100;
      r8 = { "0)": 0, "5+": call(read(clip, "3Wt"), "9n6", amount(r7) * amount(get(r5, ")"))), "78": call(read(clip, "3Wt"), "9n6", amount(r7) * amount(get(r5, "0"))), " V": call(read(clip, "3Wt"), "9n6", amount(r7) * amount(get(r5, "="))), "-)": 100, "4+": call(read(clip, "3Wt"), "9n6", 100 - amount(r3)), "68": call(read(clip, "3Wt"), "9n6", 100 - amount(r3)), "}U": call(read(clip, "3Wt"), "9n6", 100 - amount(r3)) };
      call(r6, "setTransform", r8);
    });
    set(r0, "(H5 S", function f121(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = -255;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r6 = create(get(read(clip, "flash"), "Color"), r2);
      r7 = { "0)": 0, "5+": add(get(r5, ")"), r4), "78": add(get(r5, "0"), r4), " V": add(get(r5, "="), r4), "-)": 100, "4+": 100, "68": 100, "}U": 100 };
      call(r6, "setTransform", r7);
    });
    r0 = function f122() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "}CcnK(", ["9K", "53kZ-(", "+43N"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", []);
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r0, "1U;0", function f123(r2, r3, r4, r5) {
      let r6, r7;
      if (r3 == null) {
        r3 = 2;
      }
      if (r4 == null) {
        r4 = 10;
      }
      if (r5 == null) {
        r5 = 0;
      }
      r6 = create(get(get(read(clip, "flash"), "filters"), "GlowFilter"));
      set(r6, "blurX", r3);
      set(r6, "blurY", r3);
      set(r6, "strength", r4);
      set(r6, "color", r5);
      r7 = get(r2, "filters");
      call(r7, "push", r6);
      set(r2, "filters", r7);
    });
    r0 = function f124(r2) {
      let r3;
      call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "!", { "methodName": "new", "className": "Game", "lineNumber": 40, "fileName": "Game.hx" });
      set(read(clip, "*r"), "+-(0", this);
      set(this, "-iB=", call(r2, "createEmptyMovieClip", "e", 0));
      set(this, "6QA", create(get(read(clip, "9K"), "+7U K"), r2));
      set(this, ";+", call(get(this, "6QA"), "*=_p_", "bg", get(read(clip, "44{N"), "4MvcB")));
      call(read(clip, "}-VbH"), "5nwDR", false);
      set(this, "(KA", create(read(clip, "0,k")));
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), get(get(this, "(KA"), "-iB=")));
      r3 = call(get(this, "6QA"), "*=_p_", "bg", get(read(clip, "44{N"), "3O*F2"));
      call(get(get(this, "(KA"), "-iB="), "setMask", r3);
      set(this, "2xEr8", []);
    };
    write(clip, "44{N", r0);
    set(r0, ")h-vq", r0);
    set(r0, "}CcnK(", ["44{N"]);
    set(r0, "toString", read(clip, "1X*D5"));
    set(r0, "-2w+T", null);
    set(r0, "-+*;G", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "7wz-a", r0);
    set(r1, "}, m_", function f125() {
      call(read(clip, "}-VbH"), ";ptpb");
    });
    set(r1, ";+", null);
    set(r1, "8e}TO", null);
    set(r1, "994N=(", function f126() {
    });
    set(r1, "32", null);
    set(r1, ";d3", null);
    set(r1, "4,01", null);
    set(r1, "8,3_,", null);
    set(r1, "(dm3b", function f127() {
      set(this, "=kIA", 2);
      call(get(this, "4,01"), "=0{7b");
    });
    set(r1, ";6aj0(", function f128() {
      let r2, r3, r4, r5, s0, s2;
      set(this, "=kIA", 0);
      call(get(this, "(KA"), "{}B5", 0);
      r2 = 0;
      r3 = 2;
      while (amount(r2) < amount(r3)) {
        turn();
        r4 = call(get(this, "6QA"), "*=_p_", "mcMapBut", get(read(clip, "44{N"), "4QvZJ"));
        set(r4, "_x", amount(get(read(clip, "*r"), "=OA")) * 0.5 + (amount(r2) * 2 - 1) * 30);
        set(r4, "_y", amount(get(read(clip, "*r"), "*OA")) * 0.5);
        call(r4, "gotoAndStop", add(r2, 1));
        r5 = r2;
        s0 = get(r4, "but");
        if (r5 == 0) {
          s2 = callValue(read(clip, "]6=8H("), "]QW43(", this);
        } else if (r5 == 1) {
          s2 = callValue(read(clip, "]6=8H("), "]5M)W", this);
        } else {
          s2 = null;
        }
        set(s0, "onPress", s2);
        r2 = +amount(r2) + 1;
      }
    });
    set(r1, "0D 6", function f129() {
      let r2, r3;
      r2 = get(this, "=kIA");
      if (r2 == 0) {
        call(get(this, "(KA"), "(CHri");
      } else if (r2 != 1) {
        if (r2 == 2) {
          call(get(this, "4,01"), "505t0");
          call(get(this, "(KA"), "58rO6");
        } else if (r2 == 3) {
          call(get(this, "0V)B0("), ",0ET0");
          call(get(this, "(KA"), "58rO6");
        }
      }
      r2 = call(get(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7("), "iterator");
      while (call(r2, "1ll a")) {
        turn();
        r3 = call(r2, "7Y-7");
        call(r3, "87vE7(");
      }
    });
    set(r1, "(KA", null);
    set(r1, "6QA", null);
    set(r1, "1nTw,(", function f130(r2, r3) {
      let r4, r5, r6, r7, r8;
      r4 = r3;
      r5 = get(r4, 0);
      if (r5 === "-5;Q") {
        r5 = get(r4, 1);
        set(this, ";d3", 0);
        set(this, "=kIA", 1);
        if (!r2) {
          call(get(this, "(KA"), "{}B5", r5);
          set(this, ";d3", 1);
          set(this, "=kIA", 2);
        }
        set(this, "8,3_,", []);
        r6 = 0;
        r7 = 2;
        while (amount(r6) < amount(r7)) {
          turn();
          r8 = create(read(clip, "=3+P"), call(get(this, "32"), "*=_p_", "mcHero", get(read(clip, "44{N"), "-hCnb")));
          call(r8, "}-B2", r6);
          call(get(this, "8,3_,"), "push", r8);
          r6 = +amount(r6) + 1;
        }
        set(this, "4,01", get(get(this, "8,3_,"), get(this, ";d3")));
        if (get(this, "=kIA") == 2) {
          call(get(this, "4,01"), "=0{7b");
        }
      } else if (r5 === "1U*qg") {
        r5 = get(r4, 1);
        r6 = get(r4, 2);
        if (r2) {
          set(this, "=kIA", 1);
        } else {
          set(this, "0V)B0(", get(get(this, "8,3_,"), r5));
          set(get(this, "0V)B0("), "7D=", r6);
          set(get(this, "(KA"), ",vZ9+", get(this, "0V)B0("));
          set(this, "=kIA", 3);
        }
      }
    });
    set(r1, "]QW43(", function f131() {
      call(get(this, "(KA"), "{}B5", amount(add(get(get(this, "(KA"), "*B"), 1)) % amount(get(read(clip, "0,k"), "3qk")));
    });
    set(r1, "0V)B0(", null);
    set(r1, "-iB=", null);
    set(r1, "2xEr8", null);
    set(r1, "=kIA", null);
    set(r1, ",7huX", function f132() {
    });
    set(r1, "]5M)W", function f133() {
      let t1, t2;
      call(get(this, "6QA"), "+tq5)", get(read(clip, "44{N"), "4QvZJ"));
      t1 = call(read(clip, "[Zk"), "-5;Q", get(get(this, "(KA"), "*B"));
      t2 = read(clip, "}-VbH");
      call(t2, ",XIj,", t1);
      call(read(clip, "}-VbH"), ";ptpb");
    });
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "))pAu", clip);
    set(r0, "[hS*Y", {});
    try {
      set(read(clip, "flash"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "flash"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "flash"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      set(read(clip, "flash"), "Key", get(read(clip, "_global"), "Key"));
      write(clip, "__eval", function f134(r2) {
        return read(clip, r2);
      });
      set(read(clip, "flash"), "Color", get(read(clip, "_global"), "Color"));
      set(read(clip, "flash"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      set(read(clip, "flash"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "flash"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(get(get(read(clip, "9K"), "53kZ-("), "-0]rl"), "*5oz7(", create(read(clip, "0d2T")));
      set(read(clip, "0,k"), "72}8I(", 80);
      set(read(clip, "0,k"), "3qk", 2);
      set(read(clip, "*r"), "=OA", 300);
      set(read(clip, "*r"), "*OA", 300);
      set(read(clip, "*r"), "+-(0", null);
      set(read(clip, "8ko"), "(L0l+", 0.5);
      set(read(clip, "=3+P"), "0BPxA", 6);
      set(read(clip, "=3+P"), "+fSN", 5);
      set(read(clip, "2C0["), "9ORe0(", 0.99);
      set(read(clip, "44{N"), "4MvcB", 1);
      set(read(clip, "44{N"), "3O*F2", 2);
      set(read(clip, "44{N"), ";B2p1", 20);
      set(read(clip, "44{N"), "-hCnb", 1);
      set(read(clip, "44{N"), "8Z=cb", 2);
      set(read(clip, "44{N"), "+WG+2", 7);
      set(read(clip, "44{N"), "4QvZJ", 8);
    } catch (error) {
      r0 = caught(error);
      s0 = call(get(read(clip, "[8X6+"), "7]AJ"), ";NnY2(", r0, { "fileName": "(uncaught exception)" });
    }
  },
];
