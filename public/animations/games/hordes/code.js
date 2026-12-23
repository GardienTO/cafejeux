// Généré depuis hordes.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, argumentsOf, call, callSuper, callValue, caught, create, extend, get, getProperty, getTime, implement, namesOf, random, read, remove, set, toText, turn, typeOf, write,
}) => [
  // sprite 84, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 151, frame 1
  function (clip) {
    if (get(read(clip, "smc"), "_rotation") == 269) {
      set(read(clip, "smc"), "_rotation", random(180) + 270);
    }
    set(read(clip, "smc"), "_rotation", add(get(read(clip, "smc"), "_rotation"), 1));
  },
  // sprite 151, frame 2
  function (clip) {
    clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, t26, t27, t28, t29, t30, t31, t32, t33, t34, t35, t36, t37, t38, t39, t40, t41, t42, t43, t44, t45, t46, t47, t48, t49, t50, t51, t52, t53, t54, t55, t56, t57, t58, t59, t60, t61, t62, t63, t64, t65, t66, t67, t68, t69;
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
    r0 = function f3() {
    };
    write(clip, "4rH6a", r0);
    set(r0, "__name__", ["4rH6a"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";Bkn9", function f4(r2) {
      return call(read(clip, "_global"), "escape", r2);
    });
    set(r0, "+M;(j", function f5(r2) {
      return call(read(clip, "_global"), "unescape", r2);
    });
    set(r0, "2*3q", function f6(r2) {
      return call(call(call(call(call(call(r2, "split", "&"), "join", "&amp;"), "split", "<"), "join", "&lt;"), "split", ">"), "join", "&gt;");
    });
    set(r0, "{+M,2", function f7(r2) {
      return call(call(call(call(call(call(r2, "split", "&gt;"), "join", ">"), "split", "&lt;"), "join", "<"), "split", "&amp;"), "join", "&");
    });
    set(r0, "[qvZt", function f8(r2, r3) {
      let t1, s0;
      t1 = !(amount(get(r2, "length")) < amount(get(r3, "length")));
      s0 = t1;
      if (t1) {
        s0 = call(r2, "substr", 0, get(r3, "length")) == r3;
      }
      return s0;
    });
    set(r0, ")-B9J", function f9(r2, r3) {
      let r4, r5, s0;
      r4 = get(r3, "length");
      r5 = get(r2, "length");
      s0 = !(amount(r5) < amount(r4));
      if (!(amount(r5) < amount(r4))) {
        s0 = call(r2, "substr", amount(r5) - amount(r4), r4) == r3;
      }
      return s0;
    });
    set(r0, "9LZa5", function f10(r2, r3) {
      let r4, s0;
      r4 = call(r2, "charCodeAt", r3);
      s0 = !(amount(r4) < 9);
      if (!(amount(r4) < 9)) {
        s0 = !(amount(r4) > 13);
      }
      if (!s0) {
        s0 = r4 == 32;
      }
      return s0;
    });
    set(r0, "]oME1", function f11(r2) {
      let r3, r4, s0;
      r3 = get(r2, "length");
      r4 = 0;
      for (;;) {
        turn();
        s0 = amount(r4) < amount(r3);
        if (amount(r4) < amount(r3)) {
          s0 = call(read(clip, "4rH6a"), "9LZa5", r2, r4);
        }
        if (s0) {
          r4 = +amount(r4) + 1;
        } else if (amount(r4) > 0) {
          return call(r2, "substr", r4, amount(r3) - amount(r4));
        } else {
          return r2;
        }
      }
    });
    set(r0, "{GzF5", function f12(r2) {
      let r3, r4, s0;
      r3 = get(r2, "length");
      r4 = 0;
      for (;;) {
        turn();
        s0 = amount(r4) < amount(r3);
        if (amount(r4) < amount(r3)) {
          s0 = call(read(clip, "4rH6a"), "9LZa5", r2, amount(r3) - amount(r4) - 1);
        }
        if (s0) {
          r4 = +amount(r4) + 1;
        } else if (amount(r4) > 0) {
          return call(r2, "substr", 0, amount(r3) - amount(r4));
        } else {
          return r2;
        }
      }
    });
    set(r0, "=mFB", function f13(r2) {
      let t1, t2;
      t1 = call(read(clip, "4rH6a"), "{GzF5", r2);
      t2 = read(clip, "4rH6a");
      return call(t2, "]oME1", t1);
    });
    set(r0, "7nC=", function f14(r2, r3, r4) {
      let r5, r6;
      r5 = get(r2, "length");
      r6 = get(r3, "length");
      while (amount(r5) < amount(r4)) {
        turn();
        if (amount(r4) - amount(r5) < amount(r6)) {
          r2 = add(r2, call(r3, "substr", 0, amount(r4) - amount(r5)));
          r5 = r4;
        } else {
          r2 = add(r2, r3);
          r5 = add(r5, r6);
        }
      }
      return r2;
    });
    set(r0, " SD5", function f15(r2, r3, r4) {
      let r5, r6, r7;
      r5 = "";
      r6 = get(r2, "length");
      if (amount(r6) < amount(r4)) {
        r7 = get(r3, "length");
        while (amount(r6) < amount(r4)) {
          turn();
          if (amount(r4) - amount(r6) < amount(r7)) {
            r5 = add(r5, call(r3, "substr", 0, amount(r4) - amount(r6)));
            r6 = r4;
          } else {
            r5 = add(r5, r3);
            r6 = add(r6, r7);
          }
        }
        return add(r5, r2);
      } else {
        return r2;
      }
    });
    set(r0, "}wUHz", function f16(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    set(r0, "[+5", function f17(r2, r3) {
      let r4, r5;
      r4 = "";
      r5 = "0123456789ABCDEF";
      for (;;) {
        turn();
        r4 = add(call(r5, "charAt", r2 & 15), r4);
        r2 = r2 >>> 4;
        if (!(amount(r2) > 0)) {
          break;
        }
      }
      label3: {
        if (r3 != null) {
          for (;;) {
            turn();
            if (amount(get(r4, "length")) < amount(r3)) {
              r4 = "0" + toText(r4);
            } else {
              break label3;
            }
          }
        }
      }
      return r4;
    });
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
    r0 = function f18() {
    };
    write(clip, "96nT}", r0);
    set(r0, "__name__", ["96nT}"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "5sgUD(", function f19(r2, r3) {
      return call(get(this, "hasOwnProperty"), "call", r2, r3);
    });
    set(r0, "+Da3+", function f20(r2, r3) {
      return get(r2, r3);
    });
    set(r0, ")BnwT", function f21(r2, r3, r4) {
      set(r2, r3, r4);
    });
    set(r0, "8VmMl", function f22(r2, r3, r4) {
      return call(r3, "apply", r2, r4);
    });
    set(r0, "6cXX(", function f23(r2) {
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
    set(r0, ")otIJ", function f24(r2) {
      let s0;
      s0 = typeOf(r2) == "function";
      if (typeOf(r2) == "function") {
        s0 = get(r2, "__name__") == null;
      }
      return s0;
    });
    set(r0, "4-v40", function f25(r2, r3) {
      let s0;
      if (r2 == r3) {
        s0 = 0;
      } else if (amount(r2) > amount(r3)) {
        s0 = 1;
      } else {
        s0 = -1;
      }
      return s0;
    });
    set(r0, ";VOZn", function f26(r2, r3) {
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
    set(r0, "+WZ;m", function f27(r2) {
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
    set(r0, "7t4B (", function f28(r2, r3) {
      if (call(get(this, "hasOwnProperty"), "call", r2, r3) == true) {
        remove(r2, r3);
        return true;
      } else {
        return false;
      }
    });
    set(r0, "+QD*", function f29(r2) {
      let r3, r4, r5, r6;
      r3 = {};
      r4 = 0;
      r5 = call(read(clip, "96nT}"), "6cXX(", r2);
      while (amount(r4) < amount(get(r5, "length"))) {
        turn();
        r6 = get(r5, r4);
        r4 = +amount(r4) + 1;
        set(r3, r6, get(r2, r6));
      }
      return r3;
    });
    set(r0, "+okqK(", function f30(v1) {
      return function f31() {
        return callValue(v1, argumentsOf(arguments, f31));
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
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t7 = namesOf(r2);
    s0 = t7;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t8 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t8, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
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
    r0 = function f32() {
      set(this, ")", "");
    };
    write(clip, "[vXe-", r0);
    set(r0, "__name__", ["[vXe-"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f33(r2) {
      set(this, ")", add(get(this, ")"), r2));
    });
    set(r1, "5b)fM", function f34(r2) {
      set(this, ")", add(get(this, ")"), call(read(clip, "String"), "fromCharCode", r2)));
    });
    set(r1, "]}gvR", function f35(r2, r3, r4) {
      set(this, ")", add(get(this, ")"), call(r2, "substr", r3, r4)));
    });
    set(r1, ")", null);
    set(r1, "toString", function f36() {
      return get(this, ")");
    });
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["-5;Q", "0mqz+(", "+nPx,(", "{PDH7(", "5BWQ-", "*I ap", "]{Lfa", "2yq[x", "(aegX", "0VyZ_", "3bVpm", "6Fjy8(", "8CsXy", ",3M_(("]);
    set(r0, "5BWQ-", function f37(r2, r3, r4, r5) {
      let t1;
      t1 = ["5BWQ-", 4, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "+nPx,(", function f38(r2) {
      let t1;
      t1 = ["+nPx,(", 2, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "*I ap", function f39(r2, r3, r4, r5, r6) {
      let t1;
      t1 = ["*I ap", 5, r2, r3, r4, r5, r6];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "0mqz+(", function f40(r2, r3, r4, r5, r6) {
      let t1;
      t1 = ["0mqz+(", 1, r2, r3, r4, r5, r6];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "]{Lfa", function f41(r2, r3, r4, r5) {
      let t1;
      t1 = ["]{Lfa", 6, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "-5;Q", function f42(r2, r3, r4, r5, r6, r7, r8, r9) {
      let t1;
      t1 = ["-5;Q", 0, r2, r3, r4, r5, r6, r7, r8, r9];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "{PDH7(", function f43(r2, r3, r4, r5, r6, r7, r8) {
      let t1;
      t1 = ["{PDH7(", 3, r2, r3, r4, r5, r6, r7, r8];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "0VyZ_", function f44(r2, r3, r4, r5) {
      let t1;
      t1 = ["0VyZ_", 9, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t12 = [",3M_((", 13];
    set(t12, "__enum__", r0);
    set(t12, "toString", read(clip, ")PVyX"));
    set(r0, ",3M_((", t12);
    set(r0, "(aegX", function f45(r2, r3, r4, r5) {
      let t1;
      t1 = ["(aegX", 8, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "2yq[x", function f46(r2, r3, r4, r5) {
      let t1;
      t1 = ["2yq[x", 7, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "6Fjy8(", function f47(r2, r3, r4, r5) {
      let t1;
      t1 = ["6Fjy8(", 11, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t13 = ["3bVpm", 10];
    set(t13, "__enum__", r0);
    set(t13, "toString", read(clip, ")PVyX"));
    set(r0, "3bVpm", t13);
    set(r0, "8CsXy", function f48(r2, r3, r4) {
      let t1;
      t1 = ["8CsXy", 12, r2, r3, r4];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = create(read(clip, "Object"));
    write(clip, "9rtK-(", r0);
    set(r0, "__ename__", ["9rtK-("]);
    set(r0, "__constructs__", ["[u3Kg", "(hb", "7GcS;", "{CoR9", "83xqo", "65eqN", "9nW", "77Y", "7h)iI(", "4aC]"]);
    t14 = ["{CoR9", 3];
    set(t14, "__enum__", r0);
    set(t14, "toString", read(clip, ")PVyX"));
    set(r0, "{CoR9", t14);
    t15 = ["9nW", 6];
    set(t15, "__enum__", r0);
    set(t15, "toString", read(clip, ")PVyX"));
    set(r0, "9nW", t15);
    t16 = ["77Y", 7];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "77Y", t16);
    t17 = ["(hb", 1];
    set(t17, "__enum__", r0);
    set(t17, "toString", read(clip, ")PVyX"));
    set(r0, "(hb", t17);
    t18 = ["7GcS;", 2];
    set(t18, "__enum__", r0);
    set(t18, "toString", read(clip, ")PVyX"));
    set(r0, "7GcS;", t18);
    t19 = ["7h)iI(", 8];
    set(t19, "__enum__", r0);
    set(t19, "toString", read(clip, ")PVyX"));
    set(r0, "7h)iI(", t19);
    t20 = ["[u3Kg", 0];
    set(t20, "__enum__", r0);
    set(t20, "toString", read(clip, ")PVyX"));
    set(r0, "[u3Kg", t20);
    t21 = ["83xqo", 4];
    set(t21, "__enum__", r0);
    set(t21, "toString", read(clip, ")PVyX"));
    set(r0, "83xqo", t21);
    t22 = ["4aC]", 9];
    set(t22, "__enum__", r0);
    set(t22, "toString", read(clip, ")PVyX"));
    set(r0, "4aC]", t22);
    t23 = ["65eqN", 5];
    set(t23, "__enum__", r0);
    set(t23, "toString", read(clip, ")PVyX"));
    set(r0, "65eqN", t23);
    r0 = create(read(clip, "Object"));
    write(clip, " [V5{", r0);
    set(r0, "__ename__", [" [V5{"]);
    set(r0, "__constructs__", ["{cCE*(", "]9Ez+(", "+}l+H(", "5EuhE", "2VS3r", "5}1Z", "7w=;5", "}I8Jk", "]xg3O", "5kRgO", "(Ur", "=2AO"]);
    t24 = ["5kRgO", 9];
    set(t24, "__enum__", r0);
    set(t24, "toString", read(clip, ")PVyX"));
    set(r0, "5kRgO", t24);
    t25 = ["]xg3O", 8];
    set(t25, "__enum__", r0);
    set(t25, "toString", read(clip, ")PVyX"));
    set(r0, "]xg3O", t25);
    t26 = ["=2AO", 11];
    set(t26, "__enum__", r0);
    set(t26, "toString", read(clip, ")PVyX"));
    set(r0, "=2AO", t26);
    t27 = ["+}l+H(", 2];
    set(t27, "__enum__", r0);
    set(t27, "toString", read(clip, ")PVyX"));
    set(r0, "+}l+H(", t27);
    t28 = ["{cCE*(", 0];
    set(t28, "__enum__", r0);
    set(t28, "toString", read(clip, ")PVyX"));
    set(r0, "{cCE*(", t28);
    t29 = ["}I8Jk", 7];
    set(t29, "__enum__", r0);
    set(t29, "toString", read(clip, ")PVyX"));
    set(r0, "}I8Jk", t29);
    t30 = ["(Ur", 10];
    set(t30, "__enum__", r0);
    set(t30, "toString", read(clip, ")PVyX"));
    set(r0, "(Ur", t30);
    t31 = ["2VS3r", 4];
    set(t31, "__enum__", r0);
    set(t31, "toString", read(clip, ")PVyX"));
    set(r0, "2VS3r", t31);
    t32 = ["5}1Z", 5];
    set(t32, "__enum__", r0);
    set(t32, "toString", read(clip, ")PVyX"));
    set(r0, "5}1Z", t32);
    t33 = ["]9Ez+(", 1];
    set(t33, "__enum__", r0);
    set(t33, "toString", read(clip, ")PVyX"));
    set(r0, "]9Ez+(", t33);
    t34 = ["7w=;5", 6];
    set(t34, "__enum__", r0);
    set(t34, "toString", read(clip, ")PVyX"));
    set(r0, "7w=;5", t34);
    t35 = ["5EuhE", 3];
    set(t35, "__enum__", r0);
    set(t35, "toString", read(clip, ")PVyX"));
    set(r0, "5EuhE", t35);
    r0 = create(read(clip, "Object"));
    write(clip, "8MPjp", r0);
    set(r0, "__ename__", ["8MPjp"]);
    set(r0, "__constructs__", ["6}i", "]CYzl", "3k2P"]);
    t36 = ["3k2P", 2];
    set(t36, "__enum__", r0);
    set(t36, "toString", read(clip, ")PVyX"));
    set(r0, "3k2P", t36);
    t37 = ["6}i", 0];
    set(t37, "__enum__", r0);
    set(t37, "toString", read(clip, ")PVyX"));
    set(r0, "6}i", t37);
    t38 = ["]CYzl", 1];
    set(t38, "__enum__", r0);
    set(t38, "toString", read(clip, ")PVyX"));
    set(r0, "]CYzl", t38);
    r0 = create(read(clip, "Object"));
    write(clip, "3xFoF(", r0);
    set(r0, "__ename__", ["3xFoF("]);
    set(r0, "__constructs__", [",B]dM", "[]zS"]);
    t39 = ["[]zS", 1];
    set(t39, "__enum__", r0);
    set(t39, "toString", read(clip, ")PVyX"));
    set(r0, "[]zS", t39);
    t40 = [",B]dM", 0];
    set(t40, "__enum__", r0);
    set(t40, "toString", read(clip, ")PVyX"));
    set(r0, ",B]dM", t40);
    r0 = function f49() {
    };
    write(clip, "=(,aA", r0);
    set(r0, "__name__", ["=(,aA"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    r0 = function f50() {
    };
    set(read(clip, " D(1"), "8D2UU", r0);
    set(r0, "__name__", [" D(1", "8D2UU"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    r0 = function f51() {
    };
    write(clip, "}]zS", r0);
    set(r0, "__name__", ["}]zS"]);
    set(r0, "__interfaces__", [get(read(clip, " D(1"), "8D2UU")]);
    implement(r0, get(read(clip, " D(1"), "8D2UU"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    t41 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t41, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t42 = namesOf(r2);
    s0 = t42;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f52() {
    };
    write(clip, "(GEO", r0);
    set(r0, "__name__", ["(GEO"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "0", null);
    set(r0, "+4o6D(", function f53() {
      let r2, r3, r4, r5, r0, r6, r7;
      set(read(clip, "(GEO"), "0", create(read(clip, "Array")));
      r2 = get(read(clip, "=(,aA"), "[YyD-(");
      r3 = create(read(clip, "Array"));
      r4 = 0;
      while (amount(r4) < amount(r2)) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r5 = r0;
        set(get(read(clip, "(GEO"), "0"), r5, create(read(clip, "Array")));
        r6 = 0;
        while (amount(r6) < amount(r2)) {
          turn();
          r0 = r6;
          r6 = +amount(r0) + 1;
          r7 = r0;
          set(get(get(read(clip, "(GEO"), "0"), r5), r7, { "_propfixed0": r5, "_propfixed1": r7, "9": 0, "_propfixed3": false });
        }
      }
      r4 = 1;
      while (amount(r4) < 4) {
        turn();
        r0 = r4;
        r4 = +amount(r0) + 1;
        r5 = r0;
        set(get(get(read(clip, "(GEO"), "0"), amount(r2) - amount(r5)), amount(r2) - amount(r5), { "_propfixed0": amount(r2) - amount(r5), "_propfixed1": amount(r2) - amount(r5), "9": 0, "_propfixed3": false });
        set(get(get(read(clip, "(GEO"), "0"), amount(r2) - amount(r5)), amount(r2) - amount(r5), { "_propfixed0": amount(r2) - amount(r5), "_propfixed1": amount(r2) - amount(r5), "9": 0, "_propfixed3": false });
      }
      r4 = get(read(clip, "=(,aA"), "8]Lo;(");
      r5 = get(r4, 1);
      if (r5 === 2) {
        r5 = call(read(clip, "3Wt"), "9n6", amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "8(njZ")) / 100);
        if (amount(r5) % 2 != 0) {
          r5 = +amount(r5) + 1;
        }
        call(read(clip, "(GEO"), "(HJ3)", get(read(clip, "(GEO"), "0"), r5);
      } else if (r5 === 1) {
        r5 = call(read(clip, "3Wt"), "9n6", amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), ";5-48(")) / 100);
        if (amount(r5) % 2 != 0) {
          r5 = +amount(r5) + 1;
        }
        call(read(clip, "(GEO"), "(HJ3)", get(read(clip, "(GEO"), "0"), r5);
      } else if (r5 === 0) {
        r5 = call(read(clip, "3Wt"), "9n6", amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "-m(Op")) / 100);
        if (amount(r5) % 2 != 0) {
          r5 = +amount(r5) + 1;
        }
        call(read(clip, "(GEO"), "(HJ3)", get(read(clip, "(GEO"), "0"), r5);
      }
      return get(read(clip, "(GEO"), "0");
    });
    set(r0, ")l c5", function f54(r2, r3) {
      let r4, r5, s0, r6, t1, r0, r7, r8;
      r4 = create(read(clip, "Array"));
      r5 = 0;
      while (amount(r5) < amount(get(r2, "length"))) {
        turn();
        r6 = get(r2, r5);
        r5 = +amount(r5) + 1;
        r7 = 0;
        while (amount(r7) < amount(get(r6, "length"))) {
          turn();
          r8 = get(r6, r7);
          r7 = +amount(r7) + 1;
          if (r8 != null) {
            call(r4, "push", r8);
          }
        }
      }
      r5 = 50;
      for (;;) {
        turn();
        s0 = amount(r3) > 0;
        if (amount(r3) > 0) {
          r0 = r5;
          r5 = +amount(r0) - 1;
          s0 = amount(r0) > 0;
        }
        if (s0) {
          r6 = get(r4, call(read(clip, "3Wt"), "random", get(r4, "length")));
          t1 = get(r6, "_propfixed0") == -1;
          s0 = t1;
          if (t1) {
            s0 = get(r6, "_propfixed1") == -1;
          }
          if (!s0) {
            set(r6, "_propfixed0", -1);
            set(r6, "_propfixed1", -1);
            r3 = +amount(r3) - 1;
          }
        } else {
          return;
        }
      }
    });
    set(r0, "(HJ3)", function f55(r2, r3) {
      let r4, s0, r5, r6, r7;
      r4 = 180;
      for (;;) {
        turn();
        s0 = amount(r3) > 0;
        if (amount(r3) > 0) {
          s0 = amount(r4) > 0;
        }
        if (s0) {
          r4 = +amount(r4) - 1;
          r5 = call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[YyD-("));
          r6 = call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[YyD-("));
          r7 = get(get(r2, r5), r6);
          if (r7 != null) {
            if (call(read(clip, "(GEO"), "2Gb7c", get(read(clip, "(GEO"), "0"), r7)) {
              set(get(r2, r5), r6, null);
              r3 = +amount(r3) - 1;
            }
          }
        } else {
          return;
        }
      }
    });
    set(r0, "2Gb7c", function f56(r2, r3) {
      let r4, r5, r6, r7, r8;
      if (amount(get(r3, "_propfixed1")) % 2 != 0) {
        r4 = call(get(read(clip, "=(,aA"), "*JerT"), "copy");
        while (amount(get(r4, "length")) > 0) {
          turn();
          r5 = call(read(clip, "3Wt"), "random", get(r4, "length"));
          r6 = get(r4, r5);
          r7 = add(get(r3, "_propfixed0"), get(r6, "_propfixed0"));
          r8 = add(get(r3, "_propfixed1"), get(r6, "_propfixed1"));
          call(r4, "splice", r5, 1);
          if (get(get(r2, r7), r8) == null) {
            return true;
          }
        }
        return false;
      } else {
        r4 = call(get(read(clip, "=(,aA"), "+JerT"), "copy");
        while (amount(get(r4, "length")) > 0) {
          turn();
          r5 = call(read(clip, "3Wt"), "random", get(r4, "length"));
          r6 = get(r4, r5);
          r7 = add(get(r3, "_propfixed0"), get(r6, "_propfixed0"));
          r8 = add(get(r3, "_propfixed1"), get(r6, "_propfixed1"));
          call(r4, "splice", r5, 1);
          if (get(get(r2, r7), r8) == null) {
            return true;
          }
        }
        return false;
      }
    });
    r0 = function f57(r2, r3) {
      let v2_K, s0;
      set(this, "}[R4,(", 0);
      set(this, "{JTQ6", r3);
      set(this, "+-(0", r2);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "playerPad", get(read(clip, "=(,aA"), "{kHX_")));
      set(get(this, "}J"), "_x", call(read(clip, "Math"), "floor", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5 - amount(get(get(this, "}J"), "_width")) * 0.5));
      set(get(this, "}J"), "_y", amount(get(read(clip, "=(,aA"), "[MqDO")) - 35);
      if (r3) {
        s0 = 1;
      } else {
        s0 = 2;
      }
      call(get(this, "}J"), "gotoAndStop", s0);
      set(get(this, "}J"), "_visible", false);
      set(get(get(this, "}J"), "+[ovK("), "_visible", false);
      v2_K = this;
      set(get(get(this, "}J"), "smc"), "onRollOver", function f58() {
        call(get(v2_K, "+-(0"), "(RvaQ", 103);
      });
      set(get(get(this, "}J"), "smc"), "onRollOut", function f59() {
        call(get(v2_K, "+-(0"), ";g(tG(");
      });
      set(get(get(this, "}J"), "smc"), "useHandCursor", false);
      call(get(get(this, "}J"), "smc"), "stop");
      set(this, "0=[m5", call(get(r2, "32"), "*=_p_", "mcPoints", get(read(clip, "=(,aA"), "{kHX_")));
      call(get(this, "0=[m5"), "gotoAndStop", 1);
      set(get(this, "0=[m5"), "_x", amount(add(get(get(this, "}J"), "_x"), amount(get(get(this, "}J"), "_width")) * 0.5)) - 6);
      set(get(this, "0=[m5"), "_y", amount(get(get(this, "}J"), "_y")) - 10);
      set(get(this, "0=[m5"), "_visible", false);
      set(this, ",XiKC", call(get(r2, "32"), "*=_p_", "mcPoints", get(read(clip, "=(,aA"), "{kHX_")));
      if (r3) {
        s0 = 2;
      } else {
        s0 = 3;
      }
      call(get(this, ",XiKC"), "gotoAndStop", s0);
      set(get(this, ",XiKC"), "_x", add(get(get(this, "}J"), "_x"), amount(get(get(this, "}J"), "_width")) * 0.5));
      set(get(this, ",XiKC"), "_y", add(get(get(this, "}J"), "_y"), 11));
      set(get(this, ",XiKC"), "_visible", false);
    };
    write(clip, ")Tqw(", r0);
    set(r0, "__name__", [")Tqw("]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f60() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
      call(get(this, "0=[m5"), "removeMovieClip");
      set(this, "0=[m5", null);
      call(get(this, ",XiKC"), "removeMovieClip");
      set(this, ",XiKC", null);
    });
    set(r1, "}ZF-m", function f61() {
      set(get(this, ",XiKC"), "_visible", true);
      set(get(this, "0=[m5"), "_visible", true);
      set(get(this, "}J"), "_visible", true);
    });
    set(r1, "+-(0", null);
    set(r1, "1]51", function f62() {
      set(get(this, ",XiKC"), "_visible", false);
      set(get(this, "0=[m5"), "_visible", false);
      set(get(this, "}J"), "_visible", false);
    });
    set(r1, "}J", null);
    set(r1, ",XiKC", null);
    set(r1, "0=[m5", null);
    set(r1, "}[R4,(", null);
    set(r1, "4PUH1", function f63(r2, r3) {
      set(get(get(this, "0=[m5"), "+Da3+"), "text", "+ " + toText(r2));
      set(get(get(this, ",XiKC"), "+Da3+"), "text", "+ " + toText(r3));
    });
    set(r1, ",93A", function f64() {
      call(this, "}ZF-m");
    });
    set(r1, "{JTQ6", null);
    r0 = function f65(r2, r3, r4, r5) {
      if (r5 == null) {
        r5 = false;
      }
      set(this, "+-(0", r2);
      set(this, "_propfixed0", r3);
      set(this, "_propfixed1", r4);
      set(this, "}[R4,(", 0);
      set(this, "}i3;,", r5);
      set(this, "-[Dd9", false);
      set(this, "2uz-M", false);
      set(this, "+shw_", false);
      set(this, "+YFB", false);
      set(this, ")FD+", false);
      set(this, " 1BD", false);
      set(this, "0W=5i", false);
      if (r5) {
        set(get(this, "}J"), "useHandCursor", false);
      }
    };
    write(clip, "+V+K", r0);
    set(r0, "__name__", ["+V+K"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "0W=5i", null);
    set(r1, ",{6cG(", function f66(r2) {
      set(this, "}[R4,(", r2);
      call(this, "8+C5");
    });
    set(r1, "*b_vF(", function f67() {
      if (get(this, "{y6)2(") != null) {
        call(get(this, "{y6)2("), "removeMovieClip");
        set(this, "{y6)2(", null);
      }
      if (get(this, "=W{QC") != null) {
        call(get(this, "=W{QC"), "removeMovieClip");
        set(this, "=W{QC", null);
      }
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "8[I17", function f68(r2, r3) {
      let r4, r5;
      r4 = get(this, "}J");
      r5 = create(read(clip, "5dGOj"), get(this, "+-(0"), r4, r3);
      set(r5, "7iP=3", r2);
      call(get(get(this, "+-(0"), "8[I17"), "*](", r5);
    });
    set(r1, "}ZF-m", function f69() {
      let t1, t2, t3, t4;
      if (get(this, "}J") == null) {
        set(this, "}J", call(get(get(this, "+-(0"), "32"), "*=_p_", "mcHex", get(read(clip, "=(,aA"), "8j3F2")));
        set(get(this, "}J"), "_x", call(this, ",aR;-"));
        set(get(this, "}J"), "_y", call(this, "8;cxI"));
        set(get(this, "}J"), "onRelease", callValue(read(clip, "]6=8H("), "onRelease", this));
        set(get(this, "}J"), "onReleaseOutside", callValue(read(clip, "]6=8H("), "9P0fQ", this));
        set(get(this, "}J"), "onRollOver", callValue(read(clip, "]6=8H("), "4lga;(", this));
        set(get(this, "}J"), "onRollOut", callValue(read(clip, "]6=8H("), "9P0fQ", this));
        set(get(get(this, "}J"), "+[ovK("), "_visible", false);
        call(get(this, "}J"), "stop");
      }
      if (get(this, " 1BD")) {
        call(get(this, "}J"), "gotoAndStop", 6);
        t3 = add(call(read(clip, "3Wt"), "random", get(get(get(this, "}J"), "smc"), "_totalframes")), 1);
        t4 = get(get(this, "}J"), "smc");
        call(t4, "gotoAndStop", t3);
      } else if (get(this, ")FD+")) {
        call(get(this, "}J"), "gotoAndStop", 8);
      } else if (get(this, "0W=5i")) {
        call(get(this, "}J"), "gotoAndStop", 7);
      } else {
        call(get(this, "}J"), "gotoAndStop", 1);
      }
      t1 = call(this, "6{96a");
      t2 = get(get(this, "}J"), "[+5");
      call(t2, "gotoAndStop", t1);
    });
    set(r1, ")FD+", null);
    set(r1, "+-(0", null);
    set(r1, "}C]J (", function f70() {
      return get(this, "}[R4,(");
    });
    set(r1, "6{96a", function f71() {
      let s0;
      if (get(this, "+shw_")) {
        return 3;
      } else {
        if (get(this, "{JTQ6")) {
          s0 = 1;
        } else {
          s0 = 2;
        }
        return s0;
      }
    });
    set(r1, ",aR;-", function f72() {
      if (amount(get(this, "_propfixed1")) % 2 != 0) {
        return add(add(amount(get(this, "_propfixed0")) * (amount(get(read(clip, "=(,aA"), "9hqeE")) * 2), get(read(clip, "=(,aA"), "9hqeE")), get(read(clip, "=(,aA"), "]VBF+("));
      } else {
        return add(amount(get(this, "_propfixed0")) * (amount(get(read(clip, "=(,aA"), "9hqeE")) * 2), get(read(clip, "=(,aA"), "]VBF+("));
      }
    });
    set(r1, "8;cxI", function f73() {
      return add(amount(get(this, "_propfixed1")) * (amount(add(get(read(clip, "=(,aA"), " oN5h"), get(read(clip, "=(,aA"), "25hZ("))) - 4), get(read(clip, "=(,aA"), "{VBF+("));
    });
    set(r1, "*B", function f74() {
      return "x" + toText(get(this, "_propfixed0")) + "_y" + toText(get(this, "_propfixed1"));
    });
    set(r1, "} fcO", function f75() {
      return get(this, "}i3;,");
    });
    set(r1, "8+C5", function f76() {
      set(this, "}i3;,", true);
      set(get(this, "}J"), "useHandCursor", false);
    });
    set(r1, "}i3;,", null);
    set(r1, "}J", null);
    set(r1, "{y6)2(", null);
    set(r1, "=W{QC", null);
    set(r1, "2uz-M", null);
    set(r1, "onRelease", function f77() {
      if (get(get(this, "+-(0"), "8+C5")) {
        return undefined;
      } else if (get(this, "-[Dd9")) {
        return undefined;
      } else if (get(this, "}i3;,")) {
        return undefined;
      } else if (call(read(clip, "}-VbH"), "4mok0")) {
        if (call(read(clip, "}-VbH"), "+4Z+[")) {
          call(get(this, "+-(0"), "9WV5)", get(this, "_propfixed0"), get(this, "_propfixed1"));
        } else {
          return undefined;
        }
      } else {
        return undefined;
      }
    });
    set(r1, "9P0fQ", function f78() {
      if (get(get(this, "+-(0"), "8+C5")) {
        return undefined;
      } else if (get(this, "}i3;,")) {
        return undefined;
      } else {
        set(get(get(this, "+-(0"), "*HfMs"), "_visible", false);
      }
    });
    set(r1, "4lga;(", function f79() {
      if (get(get(this, "+-(0"), "8+C5")) {
        return undefined;
      } else if (get(this, "-[Dd9")) {
        return undefined;
      } else if (get(this, "}i3;,")) {
        return undefined;
      } else if (call(read(clip, "}-VbH"), "4mok0")) {
        set(get(get(this, "+-(0"), "*HfMs"), "_xscale", get(get(this, "}J"), "_xscale"));
        set(get(get(this, "+-(0"), "*HfMs"), "_yscale", get(get(this, "}J"), "_yscale"));
        set(get(get(this, "+-(0"), "*HfMs"), "_x", get(get(this, "}J"), "_x"));
        set(get(get(this, "+-(0"), "*HfMs"), "_y", get(get(this, "}J"), "_y"));
        set(get(get(this, "+-(0"), "*HfMs"), "_visible", true);
      } else {
        return undefined;
      }
    });
    set(r1, "}[R4,(", null);
    set(r1, "5KS42", function f80(r2) {
      if (r2 == null) {
        r2 = false;
      }
      if (get(this, "{y6)2(") == null) {
        set(this, "{y6)2(", call(get(get(this, "+-(0"), "32"), "*=_p_", "mcShield", get(read(clip, "=(,aA"), "8j3F2")));
        set(get(this, "{y6)2("), "_x", add(get(get(this, "}J"), "_x"), 26));
        set(get(this, "{y6)2("), "_y", add(get(get(this, "}J"), "_y"), 26));
        call(get(this, "{y6)2("), "gotoAndStop", 1);
        set(get(this, "{y6)2("), "_visible", false);
      }
      if (r2) {
        call(get(this, "{y6)2("), "gotoAndStop", 2);
        set(get(this, "{y6)2("), "_visible", true);
        set(this, "2uz-M", true);
      } else {
        call(get(this, "{y6)2("), "gotoAndStop", 1);
        set(get(this, "{y6)2("), "_visible", true);
        set(this, "-[Dd9", true);
      }
    });
    set(r1, "=4Ihs", function f81() {
      let t1, s0, t2, t3, t4, t5, t6, t7, t8, t9, t10;
      if (get(this, "0W=5i")) {
        call(get(this, "}J"), "gotoAndStop", 7);
        t9 = call(this, "6{96a");
        t10 = get(get(this, "}J"), "[+5");
        call(t10, "gotoAndStop", t9);
        set(get(get(this, "}J"), "+[ovK("), "_visible", false);
        return undefined;
      } else if (amount(get(this, "}[R4,(")) > 0) {
        t1 = get(this, "=W{QC") != null;
        s0 = t1;
        if (t1) {
          t8 = !get(this, "+YFB");
          s0 = t8;
          if (t8) {
            s0 = get(get(this, "=W{QC"), "_visible");
          }
        }
        if (s0) {
          set(get(this, "=W{QC"), "_visible", false);
        }
        if (get(this, "+shw_")) {
          call(get(this, "}J"), "gotoAndStop", 4);
          t6 = call(this, "6{96a");
          t7 = get(get(this, "}J"), "[+5");
          call(t7, "gotoAndStop", t6);
          set(get(get(this, "}J"), "+[ovK("), "_visible", false);
          call(get(get(this, "}J"), "smc"), "gotoAndStop", add(get(this, "}[R4,("), 1));
          return undefined;
        } else if (get(this, "{JTQ6")) {
          call(get(this, "}J"), "gotoAndStop", 3);
          t4 = call(this, "6{96a");
          t5 = get(get(this, "}J"), "[+5");
          call(t5, "gotoAndStop", t4);
          set(get(get(this, "}J"), "+[ovK("), "_visible", false);
          call(get(get(this, "}J"), "smc"), "gotoAndStop", add(get(this, "}[R4,("), 1));
          return undefined;
        } else {
          call(get(this, "}J"), "gotoAndStop", 2);
          t2 = call(this, "6{96a");
          t3 = get(get(this, "}J"), "[+5");
          call(t3, "gotoAndStop", t2);
          set(get(get(this, "}J"), "+[ovK("), "_visible", false);
          call(get(get(this, "}J"), "smc"), "gotoAndStop", add(get(this, "}[R4,("), 1));
        }
      } else {
        call(this, "{L 35");
        return undefined;
      }
    });
    set(r1, "{L 35", function f82() {
      if (get(this, "{y6)2(") != null) {
        call(get(this, "{y6)2("), "removeMovieClip");
        set(this, "{y6)2(", null);
      }
      if (get(this, "=W{QC") != null) {
        call(get(this, "=W{QC"), "removeMovieClip");
        set(this, "=W{QC", null);
      }
      set(this, "+shw_", false);
      set(this, "}[R4,(", 0);
      call(get(this, "}J"), "gotoAndStop", 1);
      call(get(get(this, "}J"), "smc"), "gotoAndStop", 1);
      set(this, "}i3;,", false);
    });
    set(r1, "4PUH1", function f83(r2) {
      set(this, "}[R4,(", r2);
      call(this, "8+C5");
    });
    set(r1, "0m5{=(", function f84(r2) {
      set(this, "{JTQ6", r2);
    });
    set(r1, "(Pvz=(", function f85() {
      set(this, "+YFB", true);
    });
    set(r1, "-[Dd9", null);
    set(r1, "{o]5L(", function f86() {
      set(this, "{JTQ6", !get(this, "{JTQ6"));
    });
    set(r1, "-vp-J", function f87(r2, r3) {
      let t1, t2, r4;
      t1 = call(this, "6{96a");
      t2 = get(this, "+-(0");
      r4 = create(read(clip, "]7=aG("), t2, this, r2, t1);
      set(r4, "7iP=3", r3);
      call(get(get(this, "+-(0"), "8[I17"), "*](", r4);
    });
    set(r1, "{JTQ6", null);
    set(r1, "toString", function f88() {
      return "Cell (" + toText(get(this, "_propfixed0")) + "," + toText(get(this, "_propfixed1")) + ") [points:" + toText(get(this, "}[R4,(")) + ",zombie:" + toText(get(this, "+shw_")) + ",arma:" + toText(get(this, "0W=5i")) + ",void:" + toText(get(this, " 1BD")) + ",shield:" + toText(get(this, "-[Dd9")) + ",megaShield:" + toText(get(this, "2uz-M")) + ",trap:" + toText(get(this, "+YFB")) + "_propfixed3";
    });
    set(r1, "+YFB", null);
    set(r1, "]7CN6(", function f89() {
      set(this, "}i3;,", false);
      set(get(this, "}J"), "useHandCursor", true);
    });
    set(r1, ")oFPB", function f90() {
      set(this, "-[Dd9", false);
      call(get(this, "{y6)2("), "gotoAndStop", 1);
      set(get(this, "{y6)2("), "_visible", false);
    });
    set(r1, ")aI76(", function f91() {
      set(this, "+YFB", false);
    });
    set(r1, "][hPK(", function f92() {
      set(this, "+shw_", false);
    });
    set(r1, " 1BD", null);
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    set(r1, "+shw_", null);
    set(r1, "0GqmJ(", function f93() {
      set(this, "+shw_", true);
    });
    r0 = function f94(r2) {
      let v3_K;
      v3_K = this;
      set(this, "*B", call(read(clip, "_global"), "setInterval", function f95() {
        call(v3_K, ";LI");
      }, r2));
    };
    set(read(clip, " D(1"), "{-kxL", r0);
    set(r0, "__name__", [" D(1", "{-kxL"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ",Hwi)", function f96(v4, r2) {
      let v5__propfixed3;
      v5__propfixed3 = create(get(read(clip, " D(1"), "{-kxL"), r2);
      set(v5__propfixed3, ";LI", function f97() {
        call(v5__propfixed3, "stop");
        callValue(v4);
      });
      return v5__propfixed3;
    });
    set(r0, "7MX}5", function f98() {
      return getTime() / 1000;
    });
    set(r1, "*B", null);
    set(r1, ";LI", function f99() {
    });
    set(r1, "stop", function f100() {
      if (get(this, "*B") != null) {
        call(read(clip, "_global"), "clearInterval", get(this, "*B"));
        set(this, "*B", null);
      } else {
        return undefined;
      }
    });
    r0 = function f101(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f102() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f103() {
      let r0;
      r0 = get(this, "9]A");
      set(this, "9]A", +amount(r0) + 1);
      return r0;
    });
    r0 = function f104(r2) {
      set(this, "}i3;,", false);
      set(this, "}TEE (", false);
      set(this, "+-(0", r2);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "mcOption", get(read(clip, "=(,aA"), "{kHX_")));
      call(this, "]7CN6(");
      set(get(this, "}J"), "_visible", false);
      set(this, "-*xIC", call(get(r2, "32"), "*=_p_", "mcOptionLocked", get(read(clip, "=(,aA"), "{kHX_")));
      set(get(this, "-*xIC"), "_visible", false);
      set(this, "{afMs", call(get(r2, "32"), "*=_p_", "mcSelectedOption", get(read(clip, "=(,aA"), "{kHX_")));
      set(get(this, "{afMs"), "_visible", false);
    };
    write(clip, "(izm (", r0);
    set(r0, "__name__", ["(izm ("]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "2ufmm", function f105() {
      set(get(this, "}J"), "onRelease", callValue(read(clip, "]6=8H("), "=T,uT", this));
      set(get(this, "}J"), "onReleaseOutside", callValue(read(clip, "]6=8H("), "=T,uT", this));
    });
    set(r1, " tq5)", function f106() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, ")g4tl", function f107() {
      set(this, "}TEE (", true);
      call(get(this, "}J"), "gotoAndStop", 20);
      set(this, "8T47D(", 20);
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onRelease");
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onReleaseOutside");
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onRollOut");
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onRollOver");
      set(get(this, "{afMs"), "_visible", false);
    });
    set(r1, "}TEE (", null);
    set(r1, "}ZF-m", function f108(r2) {
      set(this, "8T47D(", r2);
      call(get(this, "}J"), "gotoAndStop", r2);
      set(get(this, "}J"), "_visible", true);
    });
    set(r1, "7YDqB(", function f109() {
      if (get(this, "}TEE (")) {
        return undefined;
      } else {
        call(get(this, "+-(0"), "(RvaQ", amount(get(this, "8T47D(")) - 1);
        if (get(this, "}i3;,")) {
          return undefined;
        } else {
          set(get(this, "{afMs"), "_visible", true);
        }
      }
    });
    set(r1, "+-(0", null);
    set(r1, "1]51", function f110() {
      call(this, "8+C5");
      set(get(this, "-*xIC"), "_visible", false);
      set(get(this, "{afMs"), "_visible", false);
    });
    set(r1, "6TI=X", function f111() {
      call(get(this, "+-(0"), " s7Z8(", get(this, "}TEE ("));
      if (!get(this, "}TEE (")) {
        call(get(this, "+-(0"), ";g(tG(");
      }
      set(get(this, "{afMs"), "_visible", false);
    });
    set(r1, "8+C5", function f112() {
      set(this, "}i3;,", true);
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onRelease");
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onReleaseOutside");
      set(get(this, "}J"), "useHandCursor", false);
      set(get(this, "-*xIC"), "_visible", true);
    });
    set(r1, "}i3;,", null);
    set(r1, "}J", null);
    set(r1, "-*xIC", null);
    set(r1, "{afMs", null);
    set(r1, "}SC6", function f113(r2, r3) {
      set(get(this, "}J"), "_x", r2);
      set(get(this, "}J"), "_y", r3);
      set(get(this, "-*xIC"), "_x", r2);
      set(get(this, "-*xIC"), "_y", r3);
      set(get(this, "{afMs"), "_x", r2);
      set(get(this, "{afMs"), "_y", r3);
    });
    set(r1, "8T47D(", null);
    set(r1, "234X=(", function f114() {
      set(this, "}i3;,", true);
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onRelease");
      call(read(clip, "96nT}"), "7t4B (", get(this, "}J"), "onReleaseOutside");
      call(get(this, "}J"), "gotoAndStop", 21);
      call(get(this, "+-(0"), "234X=(", amount(get(this, "8T47D(")) - 1);
    });
    set(r1, ",93A", function f115() {
      set(get(this, "}J"), "_visible", true);
    });
    set(r1, "]7CN6(", function f116() {
      set(this, "}i3;,", false);
      call(get(this, "}J"), "gotoAndStop", get(this, "8T47D("));
      set(get(this, "}J"), "onRelease", callValue(read(clip, "]6=8H("), "234X=(", this));
      set(get(this, "}J"), "onRollOver", callValue(read(clip, "]6=8H("), "7YDqB(", this));
      set(get(this, "}J"), "onRollOut", callValue(read(clip, "]6=8H("), "6TI=X", this));
      set(get(this, "}J"), "onReleaseOutside", callValue(read(clip, "]6=8H("), "6TI=X", this));
      set(get(this, "}J"), "useHandCursor", true);
      set(get(this, "-*xIC"), "_visible", false);
    });
    set(r1, "=T,uT", function f117() {
      call(get(this, "+-(0"), "=T,uT", amount(get(this, "8T47D(")) - 1);
    });
    r0 = function f118() {
      set(this, "length", 0);
    };
    write(clip, "0d2T", r0);
    set(r0, "__name__", ["0d2T"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f119(r2) {
      let r3;
      r3 = [r2];
      if (get(this, "1") == null) {
        set(this, "1", r3);
      } else {
        set(get(this, ";"), 1, r3);
      }
      set(this, ";", r3);
      set(this, "length", +amount(get(this, "length")) + 1);
    });
    set(r1, "+tq5)", function f120() {
      set(this, "1", null);
      set(this, ";", null);
      set(this, "length", 0);
    });
    set(r1, "8UMQ(", function f121(r2) {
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
    set(r1, "5qt3+", function f122() {
      let s0;
      if (get(this, "1") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, "1"), 0);
      }
      return s0;
    });
    set(r1, "1", null);
    set(r1, "6k9+D", function f123() {
      return get(this, "1") == null;
    });
    set(r1, "iterator", function f124() {
      return { "1": get(this, "1"), "1ll a": function f125() {
        return get(this, "1") != null;
      }, "7Y-7": function f126() {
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
    set(r1, ",QC3", function f127(r2) {
      let r3, r4, r5;
      r3 = create(read(clip, "[vXe-"));
      r4 = true;
      r5 = get(this, "1");
      while (r5 != null) {
        turn();
        if (r4) {
          r4 = false;
        } else {
          set(r3, ")", add(get(r3, ")"), r2));
        }
        set(r3, ")", add(get(r3, ")"), get(r5, 0)));
        r5 = get(r5, 1);
      }
      return get(r3, ")");
    });
    set(r1, "0f 5", function f128() {
      let s0;
      if (get(this, ";") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, ";"), 0);
      }
      return s0;
    });
    set(r1, "length", null);
    set(r1, "(KA", function f129(r2) {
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
    set(r1, "1AF", function f130() {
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
    set(r1, "push", function f131(r2) {
      let r3;
      r3 = [r2, get(this, "1")];
      set(this, "1", r3);
      if (get(this, ";") == null) {
        set(this, ";", r3);
      }
      set(this, "length", +amount(get(this, "length")) + 1);
    });
    set(r1, ";", null);
    set(r1, "0ENPA", function f132(r2) {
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
    set(r1, "toString", function f133() {
      let r2, r3, r4;
      r2 = create(read(clip, "[vXe-"));
      r3 = true;
      r4 = get(this, "1");
      set(r2, ")", toText(get(r2, ")")) + "{");
      while (r4 != null) {
        turn();
        if (r3) {
          r3 = false;
        } else {
          set(r2, ")", toText(get(r2, ")")) + ", ");
        }
        set(r2, ")", add(get(r2, ")"), call(read(clip, "3Wt"), "+_PpF", get(r4, 0))));
        r4 = get(r4, 1);
      }
      set(r2, ")", toText(get(r2, ")")) + "}");
      return get(r2, ")");
    });
    r0 = create(read(clip, "Object"));
    write(clip, ")fNkE", r0);
    set(r0, "__ename__", [")fNkE"]);
    set(r0, "__constructs__", ["1fsHM", "}E_]", "1+cdJ(", "-9l7M", "]lMII(", "[lR }", "4}]cH(", "[Xj;M", "=52Bs"]);
    t43 = ["-9l7M", 3];
    set(t43, "__enum__", r0);
    set(t43, "toString", read(clip, ")PVyX"));
    set(r0, "-9l7M", t43);
    set(r0, "4}]cH(", function f134(r2) {
      let t1;
      t1 = ["4}]cH(", 6, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, "[Xj;M", function f135(r2) {
      let t1;
      t1 = ["[Xj;M", 7, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    t44 = ["1+cdJ(", 2];
    set(t44, "__enum__", r0);
    set(t44, "toString", read(clip, ")PVyX"));
    set(r0, "1+cdJ(", t44);
    t45 = ["[lR }", 5];
    set(t45, "__enum__", r0);
    set(t45, "toString", read(clip, ")PVyX"));
    set(r0, "[lR }", t45);
    t46 = ["}E_]", 1];
    set(t46, "__enum__", r0);
    set(t46, "toString", read(clip, ")PVyX"));
    set(r0, "}E_]", t46);
    t47 = ["1fsHM", 0];
    set(t47, "__enum__", r0);
    set(t47, "toString", read(clip, ")PVyX"));
    set(r0, "1fsHM", t47);
    t48 = ["]lMII(", 4];
    set(t48, "__enum__", r0);
    set(t48, "toString", read(clip, ")PVyX"));
    set(r0, "]lMII(", t48);
    t49 = ["=52Bs", 8];
    set(t49, "__enum__", r0);
    set(t49, "toString", read(clip, ")PVyX"));
    set(r0, "=52Bs", t49);
    r0 = function f136() {
    };
    write(clip, "]RN]", r0);
    set(r0, "__name__", ["]RN]"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "++,6L(", function f137(r2) {
      if (get(r2, "__enum__") == null) {
        return get(r2, "__class__");
      } else {
        return null;
      }
    });
    set(r0, "}SH}_", function f138(r2) {
      return get(r2, "__enum__");
    });
    set(r0, "[Zeb+(", function f139(r2) {
      return get(r2, "__super__");
    });
    set(r0, "6ocfS", function f140(r2) {
      let r3;
      if (r2 != null) {
        r3 = get(r2, "__name__");
        return call(r3, "join", ".");
      } else {
        return null;
      }
    });
    set(r0, "5T}-0", function f141(r2) {
      let r3;
      r3 = get(r2, "__ename__");
      return call(r3, "join", ".");
    });
    set(r0, "*GzG8", function f142(r2) {
      let r3, s0;
      r3 = read(clip, r2);
      s0 = r3 == null;
      if (r3 != null) {
        s0 = get(r3, "__name__") == null;
      }
      if (s0) {
        return null;
      } else {
        return r3;
      }
    });
    set(r0, "9h6 t", function f143(r2) {
      let r3, s0;
      r3 = read(clip, r2);
      s0 = r3 == null;
      if (r3 != null) {
        s0 = get(r3, "__ename__") == null;
      }
      if (s0) {
        return null;
      } else {
        return r3;
      }
    });
    set(r0, " }ng5(", function f144(r2, r3) {
      let r4;
      if (r2 != read(clip, "Array")) {
        r4 = { "__constructor__": r2, "__proto__": get(r2, "prototype") };
        call(r2, "apply", r4, r3);
        return r4;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "9wMk-", function f145(r2) {
      let r3;
      if (r2 != read(clip, "Array")) {
        r3 = create(get(read(clip, "_global"), "Object"));
        set(r3, "__proto__", get(r2, "prototype"));
        return r3;
      } else {
        return create(read(clip, "Array"));
      }
    });
    set(r0, "63{I8(", function f146(r2, r3, r4) {
      let r5, s0;
      r5 = get(r2, r3);
      if (r5 != null) {
        if (call(read(clip, "96nT}"), ")otIJ", r5)) {
          if (r4 != null) {
            return call(r5, "apply", r2, r4);
          } else {
            throw "Constructor " + toText(r3) + " need parameters";
          }
        } else {
          s0 = r4 != null;
          if (r4 != null) {
            s0 = get(r4, "length") != 0;
          }
          if (s0) {
            throw "Constructor " + toText(r3) + " does not need parameters";
          } else {
            return r5;
          }
        }
      } else {
        throw "No such constructor " + toText(r3);
      }
    });
    set(r0, "9fOzy", function f147(r2, r3, r4) {
      let r5;
      r5 = get(call(read(clip, "]RN]"), "9}mjJ(", r2), r3);
      if (r5 != null) {
        return call(read(clip, "]RN]"), "63{I8(", r2, r5, r4);
      } else {
        throw toText(r3) + " is not a valid enum constructor index";
      }
    });
    set(r0, "0UBUS", function f148(r2) {
      let r3, r4, r5, r6;
      r3 = call(read(clip, "96nT}"), "6cXX(", get(r2, "prototype"));
      r2 = get(r2, "__super__");
      while (r2 != null) {
        turn();
        r4 = 0;
        r5 = call(read(clip, "96nT}"), "6cXX(", get(r2, "prototype"));
        while (amount(r4) < amount(get(r5, "length"))) {
          turn();
          r6 = get(r5, r4);
          r4 = +amount(r4) + 1;
          call(r3, "remove", r6);
          call(r3, "push", r6);
        }
        r2 = get(r2, "__super__");
      }
      call(r3, "remove", "__class__");
      return r3;
    });
    set(r0, "1lns}", function f149(r2) {
      let r3;
      r3 = call(read(clip, "96nT}"), "6cXX(", r2);
      call(r3, "remove", "__name__");
      call(r3, "remove", "__interfaces__");
      call(r3, "remove", "__super__");
      return r3;
    });
    set(r0, "9}mjJ(", function f150(r2) {
      return get(r2, "__constructs__");
    });
    set(r0, "]*4Go", function f151(r2) {
      let r3, r4, r5;
      r3 = typeOf(r2);
      if (r3 == "null") {
        return get(read(clip, ")fNkE"), "1fsHM");
      } else if (r3 == "boolean") {
        return get(read(clip, ")fNkE"), "-9l7M");
      } else if (r3 == "string") {
        return call(read(clip, ")fNkE"), "4}]cH(", read(clip, "String"));
      } else if (r3 == "number") {
        if (call(read(clip, "Math"), "ceil", r2) != amount(r2) % 2147483648) {
          return get(read(clip, ")fNkE"), "1+cdJ(");
        } else {
          return get(read(clip, ")fNkE"), "}E_]");
        }
      } else if (r3 == "object") {
        r4 = get(r2, "__enum__");
        if (r4 == null) {
          r5 = get(r2, "__class__");
          if (r5 == null) {
            return get(read(clip, ")fNkE"), "]lMII(");
          } else {
            return call(read(clip, ")fNkE"), "4}]cH(", r5);
          }
        } else {
          return call(read(clip, ")fNkE"), "[Xj;M", r4);
        }
      } else if (r3 == "function") {
        if (get(r2, "__name__") == null) {
          return get(read(clip, ")fNkE"), "[lR }");
        } else {
          return get(read(clip, ")fNkE"), "]lMII(");
        }
      } else if (r3 == "undefined") {
        return get(read(clip, ")fNkE"), "1fsHM");
      } else {
        return get(read(clip, ")fNkE"), "=52Bs");
      }
    });
    set(r0, ";m,6N", function f152(r2, r3) {
      let r4, r5, t1, s0, r0, r6;
      if (r2 != r3) {
        if (get(r2, 0) == get(r3, 0)) {
          r4 = 2;
          r5 = get(r2, "length");
          while (amount(r4) < amount(r5)) {
            turn();
            r0 = r4;
            r4 = +amount(r0) + 1;
            r6 = r0;
            if (!call(read(clip, "]RN]"), ";m,6N", get(r2, r6), get(r3, r6))) {
              return false;
            }
          }
          r4 = get(r2, "__enum__");
          t1 = r4 != get(r3, "__enum__");
          s0 = t1;
          if (!t1) {
            s0 = r4 == null;
          }
          if (s0) {
            return false;
          } else {
            return true;
          }
        } else {
          return false;
        }
      } else {
        return true;
      }
    });
    set(r0, "(NZS)", function f153(r2) {
      return get(r2, 0);
    });
    set(r0, "4-N85(", function f154(r2) {
      return call(r2, "+wgt5", 2);
    });
    set(r0, "3;KGG(", function f155(r2) {
      return get(r2, 1);
    });
    t50 = read(clip, "9K");
    r1 = create(read(clip, "Object"));
    set(t50, "53kZ-(", r1);
    r2 = get(get(read(clip, "_global"), "9K"), "53kZ-(");
    t51 = namesOf(r2);
    s0 = t51;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f156() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "1v", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "1v"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "*nJ9-", function f157(r2) {
      return get(r2, 1);
    });
    r0 = function f158() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "73m", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "73m"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "2K", function f159(r2, r3, r4) {
      let t1, t2;
      t1 = call(read(clip, "Math"), "max", r2, r3);
      t2 = read(clip, "Math");
      return call(t2, "min", t1, r4);
    });
    set(r0, ")GiA", function f160(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
        if (r3 != null) {
          s0 = r2 == null;
        }
      }
      if (s0) {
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
        return r2;
      }
    });
    set(r0, "0Yj1", function f161(r2, r3) {
      let s0;
      s0 = r3 == 0;
      if (r3 != 0) {
        s0 = r3 == null;
        if (r3 != null) {
          s0 = r2 == null;
        }
      }
      if (s0) {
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
        return r2;
      }
    });
    set(r0, "=7I", function f162(r2, r3) {
      let t1, t2, t3, t4;
      t1 = call(read(clip, "Math"), "random");
      t2 = read(clip, "Math");
      t3 = amount(call(t2, "pow", t1, r3)) * amount(r2);
      t4 = read(clip, "3Wt");
      return call(t4, "9n6", t3);
    });
    r0 = function f163() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "75+O", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "75+O"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "}1A{_", function f164(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "_propfixed0")) - amount(get(r3, "_propfixed0"));
      r5 = amount(get(r2, "_propfixed1")) - amount(get(r3, "_propfixed1"));
      return call(read(clip, "Math"), "sqrt", amount(r4) * amount(r4) + amount(r5) * amount(r5));
    });
    set(r0, ")153L", function f165(r2, r3) {
      let r4, r5;
      r4 = amount(get(r2, "_propfixed0")) - amount(get(r3, "_propfixed0"));
      r5 = amount(get(r2, "_propfixed1")) - amount(get(r3, "_propfixed1"));
      return call(read(clip, "Math"), "atan2", r5, r4);
    });
    set(r0, "=0rPi", function f166(r2, r3) {
      let r4, r5, r6, r7, r8, r9, s0, r0;
      r4 = null;
      r5 = 0;
      r6 = get(r2, "_x");
      r7 = get(r2, "_y");
      while (true) {
        turn();
        r4 = get(r2, "_parent");
        if (get(r4, "_rotation") != 0) {
          r8 = call(read(clip, "Math"), "sqrt", amount(r6) * amount(r6) + amount(r7) * amount(r7));
          r9 = call(read(clip, "Math"), "atan2", r7, r6);
          r9 = add(r9, amount(get(r4, "_rotation")) * 0.0174);
          r6 = amount(call(read(clip, "Math"), "cos", r9)) * amount(r8);
          r7 = amount(call(read(clip, "Math"), "sin", r9)) * amount(r8);
        }
        r6 = amount(r6) * (amount(get(r4, "_xscale")) * 0.01);
        r7 = amount(r7) * (amount(get(r4, "_yscale")) * 0.01);
        r6 = add(r6, get(r4, "_x"));
        r7 = add(r7, get(r4, "_y"));
        s0 = r4 == r3;
        if (r4 != r3) {
          s0 = r4 == get(get(read(clip, "[8X6+"), "1ni"), "_root");
        }
        if (s0) {
          return { "_propfixed0": r6, "_propfixed1": r7 };
        } else {
          r2 = r4;
          r0 = r5;
          r5 = +amount(r0) + 1;
          if (amount(r0) > 20) {
            call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "GET PARENT COORD ERROR", { "fileName": "Lib.hx", "lineNumber": 83, "className": "mt.bumdum.Geom", "methodName": "getParentCoord" });
            break;
          }
        }
      }
      return null;
    });
    r0 = function f167() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "0[Y", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "0[Y"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "{SXC{", function f168(r2) {
      return { "=": r2 >> 16, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "4bfMH(", function f169(r2) {
      return get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, "2ya 0(", function f170(r2) {
      return { "(": r2 >>> 24, "=": r2 >> 16 & 255, "0": r2 >> 8 & 255, ")": r2 & 255 };
    });
    set(r0, "{mMU7(", function f171(r2) {
      return get(r2, "(") << 24 | get(r2, "=") << 16 | get(r2, "0") << 8 | get(r2, ")");
    });
    set(r0, ";CYOh", function f172(r2, r3, r4, r5) {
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
    set(r0, "(H5 S", function f173(r2, r3, r4) {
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
    set(r0, "+Dqv=(", function f174(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r7);
    });
    set(r0, "}*Hki", function f175(r2, r3, r4) {
      let r5, r6, r7;
      if (r4 == null) {
        r4 = 0.5;
      }
      r5 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r3);
      r7 = { "=": call(read(clip, "3Wt"), "9n6", amount(get(r5, "=")) * amount(r4) + amount(get(r6, "=")) * (1 - amount(r4))), "0": call(read(clip, "3Wt"), "9n6", amount(get(r5, "0")) * amount(r4) + amount(get(r6, "0")) * (1 - amount(r4))), ")": call(read(clip, "3Wt"), "9n6", amount(get(r5, ")")) * amount(r4) + amount(get(r6, ")")) * (1 - amount(r4))), "(": call(read(clip, "3Wt"), "9n6", amount(get(r5, "(")) * amount(r4) + amount(get(r6, "(")) * (1 - amount(r4))) };
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r7);
    });
    set(r0, "82z7S", function f176(r2) {
      let r3, r4, r5, r6, r0, r7, r8, r9, t1, t2;
      if (r2 == null) {
        r2 = call(read(clip, "Math"), "random");
      }
      r3 = 3;
      r4 = [0, 0, 0];
      r5 = 1 / amount(r3) * 2;
      r6 = 0;
      while (amount(r6) < amount(r3)) {
        turn();
        r0 = r6;
        r6 = +amount(r0) + 1;
        r7 = r0;
        r8 = add(r5, amount(r7) * 2 * amount(r5));
        r9 = call(get(get(read(clip, "9K"), "53kZ-("), "73m"), "0Yj1", amount(r8) - amount(r2), 0.5);
        t1 = 1.5 - amount(call(read(clip, "Math"), "abs", r9)) * 3;
        t2 = read(clip, "Math");
        set(r4, r7, call(t2, "min", t1, 1));
      }
      return { "=": call(read(clip, "3Wt"), "9n6", amount(get(r4, 0)) * 255), "0": call(read(clip, "3Wt"), "9n6", amount(get(r4, 1)) * 255), ")": call(read(clip, "3Wt"), "9n6", amount(get(r4, 2)) * 255) };
    });
    set(r0, ",JBe0", function f177(r2, r3) {
      let r4, t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12;
      r4 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      t1 = add(get(r4, "="), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
      t2 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      t3 = call(t2, "2K", 0, t1, 255);
      t4 = read(clip, "3Wt");
      set(r4, "=", call(t4, "9n6", t3));
      t5 = add(get(r4, "0"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
      t6 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      t7 = call(t6, "2K", 0, t5, 255);
      t8 = read(clip, "3Wt");
      set(r4, "0", call(t8, "9n6", t7));
      t9 = add(get(r4, ")"), (amount(call(read(clip, "Math"), "random")) * 2 - 1) * amount(r3));
      t10 = get(get(read(clip, "9K"), "53kZ-("), "73m");
      t11 = call(t10, "2K", 0, t9, 255);
      t12 = read(clip, "3Wt");
      set(r4, ")", call(t12, "9n6", t11));
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r4);
    });
    set(r0, "[YZ3L", function f178(r2) {
      return "#" + toText(call(read(clip, "4rH6a"), "[+5", r2));
    });
    set(r0, "+0Un*(", function f179(r2, r3, r4, r5) {
      let r6;
      if (r5 == null) {
        r5 = false;
      }
      if (r5) {
        r6 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", add((r2 << 16) + (r3 << 8), r4));
        set(r6, "(", 255);
        return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r6);
      } else {
        return add((r2 << 16) + (r3 << 8), r4);
      }
    });
    set(r0, "(DLf0(", function f180(r2) {
      let r3;
      r3 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "2ya 0(", r2);
      set(r3, "(", 255);
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{mMU7(", r3);
    });
    set(r0, "-v2lh", function f181(r2, r3) {
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "+Dqv=(", r2, 16777215, amount(r3) / 100);
    });
    set(r0, "*HC0}", function f182(r2, r3) {
      let r4;
      r4 = call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "{SXC{", r2);
      set(r4, "=", amount(get(r4, "=")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, "=")) * amount(r3) / 100)));
      set(r4, "0", amount(get(r4, "0")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, "0")) * amount(r3) / 100)));
      set(r4, ")", amount(get(r4, ")")) - amount(call(read(clip, "Math"), "floor", amount(get(r4, ")")) * amount(r3) / 100)));
      return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", r4);
    });
    set(r0, "=3Jqd", function f183(r2, r3, r4, r5) {
      let r6, r7, r8, s0, r9, r10;
      r6 = 0;
      r7 = 0;
      r8 = 0;
      s0 = amount(add(r2, r5)) > 100;
      if (!(amount(add(r2, r5)) > 100)) {
        s0 = amount(add(r3, r5)) > 100;
        if (!(amount(add(r3, r5)) > 100)) {
          s0 = amount(add(r4, r5)) > 100;
        }
      }
      if (s0) {
        r6 = -99;
        r7 = -99;
        r8 = -99;
        if (amount(r2) > amount(r3)) {
          s0 = r2;
        } else {
          s0 = r3;
        }
        r9 = s0;
        if (amount(r9) > amount(r4)) {
          s0 = r9;
        } else {
          s0 = r4;
        }
        r9 = s0;
        if (r9 == r2) {
          r6 = 0;
        }
        if (r9 == r3) {
          r7 = 0;
        }
        if (r9 == r5) {
          r8 = 0;
        }
        r10 = 100 - amount(r9);
        s0 = amount(r6) > 0;
        if (!(amount(r6) > 0)) {
          s0 = amount(r6) < 0;
        }
        if (s0) {
          r6 = call(read(clip, "Math"), "round", (1 - amount(add(r2, r10)) / 100) * 255);
        }
        s0 = amount(r7) > 0;
        if (!(amount(r7) > 0)) {
          s0 = amount(r7) < 0;
        }
        if (s0) {
          r7 = call(read(clip, "Math"), "round", (1 - amount(add(r3, r10)) / 100) * 255);
        }
        s0 = amount(r8) > 0;
        if (!(amount(r8) > 0)) {
          s0 = amount(r8) < 0;
        }
        if (s0) {
          r8 = call(read(clip, "Math"), "round", (1 - amount(add(r4, r10)) / 100) * 255);
        }
        return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", { "=": r6, "0": r7, ")": r8 });
      } else {
        r6 = call(read(clip, "Math"), "round", (1 - amount(add(r2, r5)) / 100) * 255);
        r7 = call(read(clip, "Math"), "round", (1 - amount(add(r3, r5)) / 100) * 255);
        r8 = call(read(clip, "Math"), "round", (1 - amount(add(r4, r5)) / 100) * 255);
        return call(get(get(read(clip, "9K"), "53kZ-("), "0[Y"), "4bfMH(", { "=": r6, "0": r7, ")": r8 });
      }
    });
    r0 = function f184() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "(Xt", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "(Xt"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "(B+[0", function f185(r2, r3, r4) {
      return call(call(r2, "split", r3), "join", r4);
    });
    r0 = function f186() {
    };
    set(get(read(clip, "9K"), "53kZ-("), "+43N", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "+43N"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "1U;0", function f187(r2, r3, r4, r5, r6) {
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
    set(r0, "-A=)", function f188(r2, r3, r4) {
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
    set(r0, "=4H0", function f189(r2, r3, r4, r5, r6) {
      let r7, r8, r9, r10, r0, r11;
      if (r3 == null) {
        r3 = 1;
      }
      if (r4 == null) {
        r4 = 0;
      }
      if (r5 == null) {
        r5 = { "=": 0, "0": 0, ")": 0 };
      }
      r7 = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
      if (r6 == null) {
        r8 = 0.25;
        r9 = 0.15;
        r10 = 0.6;
        r6 = [r8, r9, r10, 0, add(get(r5, "="), r4), r8, r9, r10, 0, add(get(r5, "0"), r4), r8, r9, r10, 0, add(get(r5, ")"), r4), 0, 0, 0, 1, 0];
      }
      r8 = [];
      r9 = 0;
      r10 = get(r7, "length");
      while (amount(r9) < amount(r10)) {
        turn();
        r0 = r9;
        r9 = +amount(r0) + 1;
        r11 = r0;
        set(r8, r11, amount(get(r7, r11)) * (1 - amount(r3)) + amount(get(r6, r11)) * amount(r3));
      }
      r9 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r9, "matrix", r8);
      r10 = get(r2, "filters");
      call(r10, "push", r9);
      set(r2, "filters", r10);
    });
    r0 = function f190(r2, r3, r4, r5) {
      set(this, "+Y", r2);
      set(this, ",Y", r3);
      set(this, "*5", r4);
      set(this, "+5", r5);
    };
    set(get(read(clip, "9K"), "53kZ-("), "*]Z2M", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "*]Z2M"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*5", null);
    set(r1, "+5", null);
    set(r1, "*QP3L", function f191(r2) {
      return { "_propfixed0": amount(get(this, "+Y")) * (1 - amount(r2)) + amount(get(this, "*5")) * amount(r2), "_propfixed1": amount(get(this, ",Y")) * (1 - amount(r2)) + amount(get(this, "+5")) * amount(r2) };
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    r0 = function f192() {
      set(this, "1", create(get(read(clip, "_global"), "Object")));
    };
    write(clip, "=j{VC", r0);
    set(r0, "__name__", ["=j{VC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " Ff_G", function f193(r2) {
      return call(get(this, "1"), "hasOwnProperty", r2);
    });
    set(r1, "6Y3", function f194(r2) {
      return get(get(this, "1"), r2);
    });
    set(r1, "1", null);
    set(r1, "iterator", function f195() {
      return { "{wH": get(this, "1"), "[B": call(this, "4x-4"), "1ll a": function f196() {
        return call(get(this, "[B"), "1ll a");
      }, "7Y-7": function f197() {
        let r2;
        r2 = call(get(this, "[B"), "7Y-7");
        return get(get(this, "{wH"), r2);
      } };
    });
    set(r1, "4x-4", function f198() {
      let r3, t1, s0, r0, r2, r4, r5;
      r3 = create(read(clip, "Array"));
      t1 = namesOf(get(this, "1"));
      s0 = t1;
      while ((r0 = s0.pop()) !== null) {
        turn();
        call(r3, "push", r0);
      }
      r2 = r3;
      r3 = 0;
      r4 = get(r2, "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        set(r2, r5, call(read(clip, "3Wt"), "9n6", get(r2, r5)));
      }
      return call(r2, "iterator");
    });
    set(r1, "0ENPA", function f199(r2) {
      if (call(get(this, "1"), "hasOwnProperty", r2)) {
        remove(get(this, "1"), r2);
        return true;
      } else {
        return false;
      }
    });
    set(r1, "7NJ", function f200(r2, r3) {
      set(get(this, "1"), r2, r3);
    });
    set(r1, "toString", function f201() {
      let r2, r3, r4, r5, t1, t2, t3;
      r2 = create(read(clip, "[vXe-"));
      set(r2, ")", toText(get(r2, ")")) + "{");
      r3 = call(this, "4x-4");
      r4 = r3;
      while (call(r4, "1ll a")) {
        turn();
        r5 = call(r4, "7Y-7");
        set(r2, ")", add(get(r2, ")"), r5));
        set(r2, ")", toText(get(r2, ")")) + " => ");
        t1 = get(r2, ")");
        t2 = call(this, "6Y3", r5);
        t3 = read(clip, "3Wt");
        set(r2, ")", add(t1, call(t3, "+_PpF", t2)));
        if (call(r3, "1ll a")) {
          set(r2, ")", toText(get(r2, ")")) + ", ");
        }
      }
      set(r2, ")", toText(get(r2, ")")) + "}");
      return get(r2, ")");
    });
    r0 = function f202(r3, r4, r5, r6, r7, r8) {
      let t1, t2;
      if (r4 == null) {
        r4 = 100;
      }
      if (r5 == null) {
        r5 = 100;
      }
      if (r6 == null) {
        r6 = true;
      }
      if (r7 == null) {
        r7 = 0;
      }
      if (r8 == null) {
        r8 = 1;
      }
      set(this, ",R", r8);
      t1 = call(read(clip, "3Wt"), "9n6", amount(r5) * amount(get(this, ",R")));
      t2 = call(read(clip, "3Wt"), "9n6", amount(r4) * amount(get(this, ",R")));
      callSuper(f202, this, t2, t1, r6, r7);
      set(this, "-iB=", r3);
      call(get(this, "-iB="), "attachBitmap", this, 0);
      set(get(this, "-iB="), "_xscale", 100 / amount(get(this, ",R")));
      set(get(this, "-iB="), "_yscale", 100 / amount(get(this, ",R")));
    };
    set(get(read(clip, "9K"), "53kZ-("), "}*X", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "}*X"]);
    set(r0, "__super__", get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"));
    extend(r0, get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "+Hp()", null);
    set(r1, "7DDwp", function f203(r2, r3, r4, r5) {
      let r6, r7;
      if (r3 == null) {
        r3 = 0;
      }
      if (r4 == null) {
        r4 = 0;
      }
      r6 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      call(r6, "scale", amount(get(r2, "_xscale")) / 100 * amount(get(this, ",R")), amount(get(r2, "_yscale")) / 100 * amount(get(this, ",R")));
      call(r6, "rotate", amount(get(r2, "_rotation")) * 0.0174);
      call(r6, "translate", add(amount(get(r2, "_x")) * amount(get(this, ",R")), r3), add(amount(get(r2, "_y")) * amount(get(this, ",R")), r4));
      if (r5 == null) {
        r5 = create(get(get(read(clip, "[8X6+"), "0000"), "ColorTransform"), 1, 1, 1, 1, 0, 0, 0, -255 + amount(get(r2, "_alpha")) * 2.55);
      }
      r7 = get(r2, "blendMode");
      call(this, "draw", r2, r6, r5, r7, null, false);
    });
    set(r1, "{)H0", function f204(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, t1, t2, r0, r12;
      call(this, "-{rzg");
      r4 = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
      r5 = 0.4;
      r6 = 0.5;
      r7 = 0.1;
      if (r3 == null) {
        r3 = 30;
      }
      r8 = [r5, r6, r7, 0, r3, r5, r6, r7, 0, r3, r5, r6, r7, 0, r3, 0, 0, 0, 1, 0];
      r9 = [];
      r10 = 0;
      r11 = get(r4, "length");
      while (amount(r10) < amount(r11)) {
        turn();
        r0 = r10;
        r10 = +amount(r0) + 1;
        r12 = r0;
        call(r9, "push", amount(get(r4, r12)) * (1 - amount(r2)) + amount(get(r8, r12)) * amount(r2));
      }
      r10 = create(get(get(read(clip, "[8X6+"), "3[4k{"), "ColorMatrixFilter"));
      set(r10, "matrix", r9);
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Point"), 0, 0);
      t2 = get(this, "rectangle");
      call(this, "applyFilter", this, t2, t1, r10);
    });
    set(r1, "-{rzg", function f205() {
      if (get(this, "+Hp()") == null) {
        set(this, "+Hp()", call(this, "clone"));
      }
    });
    set(r1, "9T54", function f206() {
      call(this, "dispose");
      if (get(this, "+Hp()") != null) {
        call(get(this, "+Hp()"), "dispose");
      }
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, ",R", null);
    set(r1, "3+YQ}", function f207() {
      let t1, t2;
      t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"));
      t2 = get(this, "+Hp()");
      call(this, "draw", t2, t1);
    });
    set(r1, "-iB=", null);
    set(r1, "(j;o7", function f208(r2, r3) {
      set(get(this, "-iB="), "_x", r2);
      set(get(this, "-iB="), "_y", r3);
    });
    r0 = function f209(r3, r4, r5, r6) {
      let r7;
      callSuper(f209, this, r3, r4, r5, true, 0, r6);
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55"), "push", this);
      set(this, "3[4k{", []);
      set(this, ",DBRf", 10);
      if (get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), "(,JNq")) {
        r7 = 2;
        call(this, "fillRect", get(this, "rectangle"), -65536);
        call(this, "fillRect", create(get(get(read(clip, "[8X6+"), "0000"), "Rectangle"), r7, r7, amount(r4) - 2 * amount(r7), amount(r5) - 2 * amount(r7)), 0);
      }
    };
    set(get(read(clip, "9K"), "53kZ-("), "-wDX[", r0);
    set(r0, "__name__", ["9K", "53kZ-(", "-wDX["]);
    set(r0, "__super__", get(get(read(clip, "9K"), "53kZ-("), "}*X"));
    extend(r0, get(get(read(clip, "9K"), "53kZ-("), "}*X"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, ";EWdZ", function f210() {
      let r2, r3, r4;
      r2 = 0;
      r3 = get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "87vE7(");
      }
    });
    set(r1, "50", null);
    set(r1, ",DBRf", null);
    set(r1, "3[4k{", null);
    set(r1, "9T54", function f211() {
      call(get(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55"), "remove", this);
      call(this, "dispose");
    });
    set(r1, "2VhU6", null);
    set(r1, "87vE7(", function f212() {
      let r2, r3, r4, t1, t2;
      if (get(this, "50") != null) {
        call(this, "colorTransform", get(this, "rectangle"), get(this, "50"));
      }
      r2 = 0;
      r3 = get(this, "3[4k{");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        t1 = create(get(get(read(clip, "[8X6+"), "0000"), "Point"), 0, 0);
        t2 = get(this, "rectangle");
        call(this, "applyFilter", this, t2, t1, r4);
      }
      if (get(this, "2VhU6") != null) {
        set(this, "2VhU6", amount(get(this, "2VhU6")) - amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (amount(get(this, "2VhU6")) < amount(get(this, ",DBRf"))) {
          r2 = amount(get(this, "2VhU6")) / amount(get(this, ",DBRf"));
          set(get(this, "-iB="), "_alpha", amount(r2) * 100);
          if (!(amount(get(this, "2VhU6")) > 0)) {
            call(this, "9T54");
          }
        }
      }
      if (get(get(this, "-iB="), "_visible") == null) {
        call(this, "9T54");
      }
    });
    r0 = function f213(r2) {
      let r3, r4;
      set(this, "849It", false);
      set(this, "1ZoMK", false);
      set(this, ";P+jG(", false);
      set(this, "1uZUH(", null);
      set(this, "-42*5", false);
      set(this, ",S1z((", true);
      set(this, "*d kn", 0);
      set(this, "{9S8O", 0);
      set(this, ";VAnm", 1);
      set(this, "-iB=", r2);
      set(this, "23ri)(", 0);
      set(this, "=yTeD", 0);
      set(this, "8+C5", false);
      set(this, "6K[*y", create(read(clip, "Array")));
      set(this, "7fkKK", create(read(clip, "Array")));
      set(this, " y[BL(", create(read(clip, "Array")));
      set(this, "2]}[0", create(read(clip, "Array")));
      set(this, "+LT;C(", create(read(clip, "Array")));
      set(this, ",-ASl", -1);
      set(this, "193_+", create(read(clip, "Array")));
      set(this, "8[I17", create(read(clip, "0d2T")));
      set(this, "+}B(", create(read(clip, "0d2T")));
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), r2));
      set(this, "0o*6", call(get(this, "32"), "*=_p_", "bground", get(read(clip, "=(,aA"), "4MvcB")));
      set(get(this, "0o*6"), "cacheAsBitmap", true);
      r3 = call(get(this, "32"), "*=_p_", "fence_top", get(read(clip, "=(,aA"), "]m0u3"));
      r4 = call(get(this, "32"), "*=_p_", "fence_bottom", get(read(clip, "=(,aA"), "]m0u3"));
      set(r4, "_y", get(r3, "_height"));
      set(this, ")zyDn", create(read(clip, "5_9Fo"), this));
      call(read(clip, "}-VbH"), "5nwDR", false);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}VVbS", function f214(r2) {
      let r3, r4, r0, r5, r6;
      r3 = 0;
      r4 = get(get(this, "+LT;C("), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        r6 = get(get(this, "+LT;C("), r5);
        if (r2 == amount(get(r6, "8T47D(")) - 1) {
          call(r6, "2ufmm");
        } else {
          call(r6, "8+C5");
        }
      }
    });
    set(r1, ",60eM", function f215(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, r14, r0, r15, r16;
      r4 = 6;
      r5 = 0;
      r6 = create(read(clip, "Array"));
      r7 = 0;
      while (amount(r7) < amount(r4)) {
        turn();
        r0 = r7;
        r7 = +amount(r0) + 1;
        r8 = r0;
        r9 = get(get(read(clip, "=(,aA"), "6Z_vR"), call(read(clip, "3Wt"), "random", get(get(read(clip, "=(,aA"), "6Z_vR"), "length")));
        call(r6, "push", r9);
        r5 = add(r5, r9);
      }
      r7 = call(r6, "copy");
      r8 = call(r6, "copy");
      r9 = 0;
      while (amount(r9) < amount(r4)) {
        turn();
        r0 = r9;
        r9 = +amount(r0) + 1;
        r10 = r0;
        r11 = call(read(clip, "3Wt"), "random", get(r6, "length"));
        r12 = get(r6, r11);
        call(r2, "push", r12);
        call(r6, "splice", r11, 1);
      }
      r9 = 0;
      while (amount(r9) < amount(r4)) {
        turn();
        r0 = r9;
        r9 = +amount(r0) + 1;
        r10 = r0;
        r11 = call(read(clip, "3Wt"), "random", get(r7, "length"));
        r12 = get(r7, r11);
        call(r3, "push", r12);
        call(r7, "splice", r11, 1);
      }
      r9 = r5;
      r10 = r5;
      r11 = create(read(clip, "Array"));
      r12 = create(read(clip, "Array"));
      r13 = 0;
      while (amount(r13) < amount(r4)) {
        turn();
        r0 = r13;
        r13 = +amount(r0) + 1;
        r14 = r0;
        call(r11, "push", 1);
        call(r12, "push", 1);
        r9 = +amount(r9) - 1;
        r10 = +amount(r10) - 1;
      }
      while (amount(r9) > 0) {
        turn();
        r13 = 0;
        while (amount(r13) < amount(r4)) {
          turn();
          r0 = r13;
          r13 = +amount(r0) + 1;
          r14 = r0;
          r15 = call(read(clip, "3Wt"), "random", get(r11, "length"));
          r16 = get(r11, r15);
          if (!(amount(r16) > 6)) {
            r9 = +amount(r9) - 1;
            r16 = +amount(r16) + 1;
            set(r11, r15, r16);
          }
        }
      }
      r13 = 0;
      while (amount(r13) < amount(get(r11, "length"))) {
        turn();
        r14 = get(r11, r13);
        r13 = +amount(r13) + 1;
        call(r2, "push", r14);
      }
      while (amount(r10) > 0) {
        turn();
        r13 = 0;
        while (amount(r13) < amount(r4)) {
          turn();
          r0 = r13;
          r13 = +amount(r0) + 1;
          r14 = r0;
          r15 = call(read(clip, "3Wt"), "random", get(r12, "length"));
          r16 = get(r12, r15);
          if (!(amount(r16) > 6)) {
            r10 = +amount(r10) - 1;
            r16 = +amount(r16) + 1;
            set(r12, r15, r16);
          }
        }
      }
      r13 = 0;
      while (amount(r13) < amount(get(r12, "length"))) {
        turn();
        r14 = get(r12, r13);
        r13 = +amount(r13) + 1;
        call(r3, "push", r14);
      }
    });
    set(r1, "+}B(", null);
    set(r1, ",+cN0(", function f216(r2, r3) {
      let r4, r5, s0, s2;
      if (r3 != 0) {
        r4 = call(this, "}Z81-", "fx_score", add(get(get(r2, "}J"), "_x"), 25), add(get(get(r2, "}J"), "_y"), 25));
        r5 = get(r4, "smc");
        s0 = get(r5, "+Da3+");
        if (amount(r3) > 0) {
          s2 = "+";
        } else {
          s2 = "";
        }
        set(s0, "text", add(s2, r3));
      } else {
        return undefined;
      }
    });
    set(r1, "}Z81-", function f217(r2, r3, r4) {
      let r5;
      r5 = call(get(this, "32"), "*=_p_", r2, get(read(clip, "=(,aA"), "]m0u3"));
      set(r5, "_x", r3);
      set(r5, "_y", r4);
      call(r5, "stop");
      call(get(this, "193_+"), "push", r5);
      return r5;
    });
    set(r1, ";VAnm", null);
    set(r1, "2CTJ*(", function f218() {
      if (get(read(clip, "=(,aA"), " yyYK(")) {
        if (call(this, "0+4Vg")) {
          return true;
        } else if (call(this, " rudK", get(this, " y[BL("))) {
          return true;
        } else {
          return false;
        }
      } else {
        return true;
      }
    });
    set(r1, ";y44=(", function f219(r2) {
      let r3;
      r3 = amount(r2) - 1;
      if (r3 == get(get(read(clip, "9rtK-("), "7GcS;"), 1)) {
        return call(this, ")-4D+");
      } else if (r3 == get(get(read(clip, "9rtK-("), "(hb"), 1)) {
        return call(this, ")-4D+");
      } else if (r3 == get(get(read(clip, "9rtK-("), "77Y"), 1)) {
        return call(this, ")-4D+");
      } else if (r3 == get(get(read(clip, "9rtK-("), "83xqo"), 1)) {
        return call(this, "1M[fW");
      } else if (r3 == get(get(read(clip, "9rtK-("), "7h)iI("), 1)) {
        return call(this, "1M[fW");
      } else {
        return true;
      }
    });
    set(r1, "*bsU7", function f220() {
      let r2;
      if (get(this, "8+C5")) {
        return false;
      } else if (amount(get(this, ",-ASl")) < 0) {
        return false;
      } else {
        r2 = get(this, ",-ASl");
        if (r2 == get(get(read(clip, "9rtK-("), "[u3Kg"), 1)) {
          return false;
        } else if (r2 == get(get(read(clip, "9rtK-("), "(hb"), 1)) {
          return true;
        } else if (r2 == get(get(read(clip, "9rtK-("), "7GcS;"), 1)) {
          return true;
        } else if (r2 == get(get(read(clip, "9rtK-("), "{CoR9"), 1)) {
          return true;
        } else if (r2 == get(get(read(clip, "9rtK-("), "83xqo"), 1)) {
          return true;
        } else if (r2 == get(get(read(clip, "9rtK-("), "65eqN"), 1)) {
          return false;
        } else if (r2 == get(get(read(clip, "9rtK-("), "9nW"), 1)) {
          return false;
        } else if (r2 == get(get(read(clip, "9rtK-("), "77Y"), 1)) {
          return true;
        } else if (r2 == get(get(read(clip, "9rtK-("), "7h)iI("), 1)) {
          return true;
        } else if (r2 == get(get(read(clip, "9rtK-("), "4aC]"), 1)) {
          return true;
        } else {
          return false;
        }
      }
    });
    set(r1, " rudK", function f221(r2) {
      let r3, r4, r5, t1, s0, t2, t3, t4;
      if (amount(get(r2, "length")) > 0) {
        r3 = 0;
        while (amount(r3) < amount(get(r2, "length"))) {
          turn();
          r4 = get(r2, r3);
          r3 = +amount(r3) + 1;
          r5 = amount(r4) - 1;
          t1 = r5 == get(get(read(clip, "9rtK-("), "(hb"), 1);
          s0 = t1;
          if (!t1) {
            t2 = r5 == get(get(read(clip, "9rtK-("), "7GcS;"), 1);
            s0 = t2;
            if (!t2) {
              t3 = r5 == get(get(read(clip, "9rtK-("), "{CoR9"), 1);
              s0 = t3;
              if (!t3) {
                t4 = r5 == get(get(read(clip, "9rtK-("), "83xqo"), 1);
                s0 = t4;
                if (!t4) {
                  s0 = r5 == get(get(read(clip, "9rtK-("), "77Y"), 1);
                }
              }
            }
          }
          if (s0) {
            return true;
          }
        }
        return false;
      } else {
        return false;
      }
    });
    set(r1, "994N=(", function f222() {
      if (call(this, "0+4Vg")) {
        return false;
      } else {
        if (get(read(clip, "=(,aA"), " yyYK(")) {
          if (call(this, " rudK", get(this, " y[BL("))) {
            return false;
          } else if (call(this, " rudK", get(this, "2]}[0"))) {
            return false;
          }
        }
        if (get(this, "23ri)(") == get(this, "=yTeD")) {
          call(this, "4[K{k", null);
        } else {
          call(this, "4[K{k", amount(get(this, "23ri)(")) > amount(get(this, "=yTeD")));
        }
        return true;
      }
    });
    set(r1, " tq5)", function f223() {
      let r2, r3, r4, r0, r5, r6, r7;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          call(get(get(get(this, ";AH0"), r4), r7), "*b_vF(");
        }
      }
      call(get(this, "0o*6"), "removeMovieClip");
      call(get(this, "774e0("), " tq5)");
      r2 = 0;
      r3 = get(this, "+LT;C(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, " tq5)");
      }
      call(get(this, ")zyDn"), " tq5)");
      call(get(this, "6WPi,"), " tq5)");
      call(get(this, "9-0n;"), " tq5)");
    });
    set(r1, "8[I17", null);
    set(r1, "1uZUH(", null);
    set(r1, "*d kn", null);
    set(r1, ",-ASl", null);
    set(r1, "5-nIJ", function f224() {
      let v6_K, r2, r3, r4;
      r2 = amount(get(read(clip, "=(,aA"), "[MqDO")) - amount(get(read(clip, "=(,aA"), "2QF=}")) * 2;
      r3 = amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "4bqds"));
      set(this, "5DZk5", amount(r2) / amount(r3) * 100);
      set(read(clip, "=(,aA"), "25hZ(", amount(get(read(clip, "=(,aA"), "25hZ(")) * amount(get(this, "5DZk5")) / 100);
      set(read(clip, "=(,aA"), " oN5h", amount(get(read(clip, "=(,aA"), "25hZ(")) * 0.5);
      set(read(clip, "=(,aA"), "9hqeE", amount(get(read(clip, "=(,aA"), "25hZ(")) * 0.866);
      v6_K = this;
      r4 = function f225(r2) {
        return amount(r2) * amount(get(v6_K, "5DZk5")) / 100;
      };
      set(read(clip, "=(,aA"), "]VBF+(", (amount(get(read(clip, "=(,aA"), "[MqDO")) - amount(add(amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(callValue(r4, get(read(clip, "=(,aA"), "4bqds"))), get(read(clip, "=(,aA"), "9hqeE")))) / 2);
      set(read(clip, "=(,aA"), "{VBF+(", (amount(get(read(clip, "=(,aA"), "[MqDO")) - (amount(get(read(clip, "=(,aA"), "[YyD-(")) / 2 * amount(get(read(clip, "=(,aA"), "25hZ(")) + amount(get(read(clip, "=(,aA"), "[YyD-(")) / 2 * amount(callValue(r4, get(read(clip, "=(,aA"), "4bqds"))))) / 2 - amount(get(read(clip, "=(,aA"), "1lxN3")));
    });
    set(r1, "1tDf3", function f226(r2) {
      let r3, r4, r0, r5, r6;
      r3 = 0;
      r4 = get(get(this, "+LT;C("), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        r6 = get(get(this, "+LT;C("), r5);
        if (!get(r6, "}TEE (")) {
          if (r2 == amount(get(r6, "8T47D(")) - 1) {
            call(r6, ")g4tl");
            break;
          }
        }
      }
      r3 = 0;
      r4 = get(get(this, "+LT;C("), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        r6 = get(get(this, "+LT;C("), r5);
        call(r6, "}ZF-m", get(r6, "8T47D("));
      }
    });
    set(r1, "(RvaQ", function f227(r2) {
      call(get(this, "774e0("), "}ZF-m", r2);
    });
    set(r1, "32", null);
    set(r1, ",S1z((", null);
    set(r1, ")4[fn", function f228() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (!get(r8, "0W=5i")) {
              if (!get(r8, " 1BD")) {
                call(r8, "]7CN6(");
              }
            }
          }
        }
      }
    });
    set(r1, "2w-FA(", function f229() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (!get(r8, "0W=5i")) {
              if (!get(r8, " 1BD")) {
                if (!(amount(get(r8, "}[R4,(")) > 0)) {
                  call(r8, "]7CN6(");
                }
              }
            }
          }
        }
      }
    });
    set(r1, "7y{3s", function f230() {
      let r2, r3, r0, r4, r5, r6, r7, r8, t1, s0;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (!get(r8, "0W=5i")) {
              if (!get(r8, " 1BD")) {
                if (!get(r8, "+shw_")) {
                  if (amount(get(r8, "}[R4,(")) > 0) {
                    t1 = get(this, ",-ASl") == get(get(read(clip, "9rtK-("), "83xqo"), 1);
                    s0 = t1;
                    if (t1) {
                      s0 = amount(get(r8, "}[R4,(")) > 6;
                    }
                    if (s0) {
                      call(r8, "8+C5");
                    } else if (call(this, "1STk0", r8)) {
                      if (get(r8, "2uz-M")) {
                        call(r8, "8+C5");
                      } else if (get(r8, "-[Dd9")) {
                        call(r8, "8+C5");
                      } else {
                        call(r8, "]7CN6(");
                      }
                    } else {
                      call(r8, "8+C5");
                    }
                  } else {
                    call(r8, "8+C5");
                  }
                }
              }
            }
          }
        }
      }
    });
    set(r1, "1h2,P", function f231() {
      let r2, r3, r0, r4, r5, r6, r7, r8, t1, s0;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (!get(r8, "0W=5i")) {
              if (!get(r8, " 1BD")) {
                if (amount(get(r8, "}[R4,(")) > 0) {
                  t1 = !get(r8, "+shw_");
                  s0 = t1;
                  if (t1) {
                    s0 = call(this, "1STk0", r8);
                  }
                  if (s0) {
                    call(r8, "8+C5");
                  } else if (get(r8, "2uz-M")) {
                    call(r8, "8+C5");
                  } else {
                    call(r8, "]7CN6(");
                  }
                } else {
                  call(r8, "8+C5");
                }
              }
            }
          }
        }
      }
    });
    set(r1, "3qzMs", function f232() {
      let r2, r3, r4, r5, t1, s0, r6, r7, r8, r9, r10, r11, r12;
      if (get(read(clip, "=(,aA"), "=2AUB")) {
        return [10, 10, 6, 6];
      } else {
        r2 = create(read(clip, "=j{VC"));
        r3 = create(read(clip, "Array"));
        r4 = 0;
        r5 = 0;
        for (;;) {
          turn();
          t1 = amount(r4) < amount(get(read(clip, "=(,aA"), "[yyxY"));
          s0 = t1;
          if (t1) {
            s0 = amount(r5) < 200;
          }
          if (s0) {
            r6 = call(read(clip, "3Wt"), "random", get(get(read(clip, "=(,aA"), "-7ftN"), "length"));
            r7 = get(get(read(clip, "=(,aA"), "-7ftN"), r6);
            r8 = add(get(r7, 1), 1);
            if (call(r2, " Ff_G", r8)) {
              r9 = false;
              r10 = 0;
              r11 = get(read(clip, "=(,aA"), "-c]ty");
              while (amount(r10) < amount(get(r11, "length"))) {
                turn();
                r12 = get(r11, r10);
                r10 = +amount(r10) + 1;
                if (r7 == r12) {
                  r5 = +amount(r5) + 1;
                  r9 = true;
                  break;
                }
              }
              if (r9) {
                continue;
              } else if (amount(call(r2, "6Y3", r8)) < 2) {
                call(r2, "7NJ", r8, 2);
              } else {
                r5 = +amount(r5) + 1;
                continue;
              }
            } else {
              call(r2, "7NJ", r8, 1);
            }
            r4 = +amount(r4) + 1;
            r5 = +amount(r5) + 1;
            call(r3, "push", r8);
          } else {
            return r3;
          }
        }
      }
    });
    set(r1, ";AH0", null);
    set(r1, "6WPi,", null);
    set(r1, "0+4Vg", function f233() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (!get(r8, " 1BD")) {
              if (!get(r8, "0W=5i")) {
                if (!get(r8, "+shw_")) {
                  if (get(r8, "}[R4,(") == 0) {
                    return true;
                  }
                }
              }
            }
          }
        }
      }
      return false;
    });
    set(r1, "(_ws=(", null);
    set(r1, "1M[fW", function f234() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (amount(get(r8, "}[R4,(")) > 0) {
              if (!get(r8, "2uz-M")) {
                if (!get(r8, "0W=5i")) {
                  if (!get(r8, " 1BD")) {
                    if (!get(r8, "+shw_")) {
                      if (call(this, "1STk0", r8)) {
                        return true;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return false;
    });
    set(r1, ")-4D+", function f235() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (amount(get(r8, "}[R4,(")) > 0) {
              if (!get(r8, "2uz-M")) {
                if (!get(r8, "0W=5i")) {
                  if (!get(r8, " 1BD")) {
                    if (get(r8, "+shw_")) {
                      return true;
                    } else if (!call(this, "1STk0", r8)) {
                      return true;
                    }
                  }
                }
              }
            }
          }
        }
      }
      return false;
    });
    set(r1, "774e0(", null);
    set(r1, ";g(tG(", function f236() {
      call(get(this, "774e0("), "1]51");
    });
    set(r1, " s7Z8(", function f237(r2) {
      if (r2) {
        return undefined;
      } else {
        set(get(this, "3ZN*d"), "_visible", false);
      }
    });
    set(r1, "4pw(b", function f238(r2) {
      let r3, r4, r0, r5, r6, r7, r8, r9, r10, t1, s0, t2;
      set(this, ";AH0", create(read(clip, "Array")));
      r3 = 0;
      r4 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        set(get(this, ";AH0"), r5, create(read(clip, "Array")));
        r6 = 0;
        r7 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r6) < amount(r7)) {
          turn();
          r0 = r6;
          r6 = +amount(r0) + 1;
          r8 = r0;
          r9 = get(get(r2, r5), r8);
          r10 = create(read(clip, "+V+K"), this, r5, r8);
          if (r9 == null) {
            set(r10, " 1BD", true);
          } else {
            t2 = get(r9, "_propfixed0") == -1;
            s0 = t2;
            if (t2) {
              s0 = get(r9, "_propfixed1") == -1;
            }
            if (s0) {
              set(r10, ")FD+", true);
            }
          }
          set(get(get(this, ";AH0"), r5), r8, r10);
        }
      }
      label7: {
        if (get(read(clip, "=(,aA"), "=2AUB")) {
          set(this, ";AH0", create(read(clip, "Array")));
          r3 = 0;
          r4 = get(read(clip, "=(,aA"), "[YyD-(");
          for (;;) {
            turn();
            if (amount(r3) < amount(r4)) {
              r0 = r3;
              r3 = +amount(r0) + 1;
              r5 = r0;
              set(get(this, ";AH0"), r5, create(read(clip, "Array")));
              r6 = 0;
              r7 = get(read(clip, "=(,aA"), "[YyD-(");
              while (amount(r6) < amount(r7)) {
                turn();
                r0 = r6;
                r6 = +amount(r0) + 1;
                r8 = r0;
                r9 = get(get(r2, r5), r8);
                r10 = create(read(clip, "+V+K"), this, r5, r8);
                if (r9 == null) {
                  set(r10, " 1BD", true);
                } else {
                  t1 = get(r9, "_propfixed0") == -1;
                  s0 = t1;
                  if (t1) {
                    s0 = get(r9, "_propfixed1") == -1;
                  }
                  if (s0) {
                    set(r10, ")FD+", true);
                  }
                }
                set(r10, "}[R4,(", get(r9, "9"));
                set(r10, "{JTQ6", get(r9, "_propfixed3"));
                set(get(get(this, ";AH0"), r5), r8, r10);
              }
            } else {
              break label7;
            }
          }
        }
      }
      r3 = 0;
      r4 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        r6 = 0;
        r7 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r6) < amount(r7)) {
          turn();
          r0 = r6;
          r6 = +amount(r0) + 1;
          r8 = r0;
          call(get(get(get(this, ";AH0"), r8), r5), "}ZF-m");
          if (get(read(clip, "=(,aA"), "=2AUB")) {
            call(get(get(get(this, ";AH0"), r8), r5), "=4Ihs");
          }
        }
      }
    });
    set(r1, "{+Sn=", function f239(r2) {
      let r3, r4, r0, r5, t1, t2;
      if (call(read(clip, "}-VbH"), "+4Z+[")) {
        if (get(this, "{9,B")) {
          set(this, "9-0n;", create(read(clip, ")Tqw("), this, true));
          call(get(this, "9-0n;"), "4PUH1", get(get(this, "6K[*y"), 0), get(get(this, "6K[*y"), 1));
          call(get(this, "9-0n;"), "}ZF-m");
        } else {
          set(this, "6WPi,", create(read(clip, ")Tqw("), this, false));
          call(get(this, "6WPi,"), "4PUH1", get(get(this, "6K[*y"), 0), get(get(this, "6K[*y"), 1));
          call(get(this, "6WPi,"), "}ZF-m");
        }
        r3 = 0;
        r4 = get(read(clip, "=(,aA"), "[yyxY");
        while (amount(r3) < amount(r4)) {
          turn();
          r0 = r3;
          r3 = +amount(r0) + 1;
          r5 = r0;
          t1 = create(read(clip, "(izm ("), this);
          t2 = get(this, "+LT;C(");
          call(t2, "push", t1);
        }
        set(this, "*HfMs", call(get(this, "32"), "*=_p_", "mcSelection", get(read(clip, "=(,aA"), "=SfXp")));
        set(get(this, "*HfMs"), "_visible", false);
        set(this, "3ZN*d", call(get(this, "32"), "*=_p_", "optionCursor", get(read(clip, "=(,aA"), "=]uE2")));
        set(get(this, "3ZN*d"), "_visible", false);
        call(get(this, "3ZN*d"), "gotoAndStop", 1);
        set(this, "774e0(", create(read(clip, ") [W9("), this));
        r3 = 0;
        r4 = get(get(this, " y[BL("), "length");
        while (amount(r3) < amount(r4)) {
          turn();
          r0 = r3;
          r3 = +amount(r0) + 1;
          r5 = r0;
          call(get(get(this, "+LT;C("), r5), "}ZF-m", get(get(this, " y[BL("), r5));
        }
        r3 = 47;
        call(get(get(this, "+LT;C("), 0), "}SC6", r3, 257);
        call(get(get(this, "+LT;C("), 1), "}SC6", add(r3, 38), 257);
        call(get(get(this, "+LT;C("), 2), "}SC6", add(r3, 135), 257);
        call(get(get(this, "+LT;C("), 3), "}SC6", add(r3, 173), 257);
      } else {
        return undefined;
      }
    });
    set(r1, ";6aj0(", function f240() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r0, r12;
      set(this, " y[BL(", call(this, "3qzMs"));
      set(this, "2]}[0", call(this, "3qzMs"));
      r2 = create(read(clip, "Array"));
      r3 = create(read(clip, "Array"));
      call(this, ",60eM", r2, r3);
      call(this, ",60eM", r2, r3);
      call(this, ",60eM", r2, r3);
      call(this, ",60eM", r2, r3);
      call(this, ",60eM", r2, r3);
      call(this, ",60eM", r2, r3);
      r4 = true;
      r5 = add(get(read(clip, "=(,aA"), "=tMK*("), call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "2+ks9(")));
      if (amount(r5) % 2 != 0) {
        r5 = +amount(r5) + 1;
      }
      r6 = call(read(clip, "(GEO"), "+4o6D(");
      r7 = get(read(clip, "=(,aA"), "[YyD-(");
      r8 = create(read(clip, "Array"));
      r9 = 0;
      while (amount(r9) < amount(r7)) {
        turn();
        r0 = r9;
        r9 = +amount(r0) + 1;
        r10 = r0;
        r11 = 0;
        while (amount(r11) < amount(r7)) {
          turn();
          r0 = r11;
          r11 = +amount(r0) + 1;
          r12 = r0;
          call(r8, "push", get(get(r6, r10), r12));
        }
      }
      r9 = create(read(clip, "Array"));
      while (amount(get(r8, "length")) > 0) {
        turn();
        r10 = call(read(clip, "3Wt"), "random", get(r8, "length"));
        r11 = get(r8, r10);
        call(r9, "push", { "_propfixed0": get(r11, "_propfixed0"), "_propfixed1": get(r11, "_propfixed1"), "7": add(call(read(clip, "3Wt"), "random", 5), 2) });
        call(r8, "splice", r10, 1);
      }
      return call(read(clip, "[Zk"), "-5;Q", r6, r2, r3, get(this, " y[BL("), get(this, "2]}[0"), r4, r5, r9);
    });
    set(r1, ";P+jG(", null);
    set(r1, "(0JlT", function f241() {
      let r2, r3, r4, r0, r5, r6, r7, r8, r9;
      r2 = 0;
      r3 = 0;
      r4 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        r6 = 0;
        r7 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r6) < amount(r7)) {
          turn();
          r0 = r6;
          r6 = +amount(r0) + 1;
          r8 = r0;
          r9 = get(get(get(this, ";AH0"), r5), r8);
          if (r9 != null) {
            if (!get(r9, " 1BD")) {
              if (!get(r9, "0W=5i")) {
                if (get(r9, "}[R4,(") == 0) {
                  r2 = +amount(r2) + 1;
                }
              }
            }
          }
        }
      }
      return r2 == 1;
    });
    set(r1, "1STk0", function f242(r2) {
      return get(r2, "{JTQ6") == get(this, "{9,B");
    });
    set(r1, ")NN6i", function f243() {
      let r2, r3, r4, r0, r5, r6, t1, s0;
      r2 = call(this, "(0JlT");
      r3 = 0;
      r4 = get(get(this, "+LT;C("), "length");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        r6 = get(get(this, "+LT;C("), r5);
        t1 = amount(get(r6, "8T47D(")) - 1 == get(get(read(clip, "9rtK-("), "65eqN"), 1);
        s0 = t1;
        if (t1) {
          s0 = r2;
        }
        if (s0) {
          call(r6, "8+C5");
        } else if (call(this, ";y44=(", get(r6, "8T47D("))) {
          if (!get(r6, "}TEE (")) {
            call(r6, "]7CN6(");
          }
        } else {
          call(r6, "8+C5");
        }
      }
    });
    set(r1, "8+C5", null);
    set(r1, "(-Y}8", function f244() {
      let r2, r3, r4;
      set(get(this, "*HfMs"), "_visible", false);
      set(get(this, "3ZN*d"), "_visible", false);
      r2 = 0;
      r3 = get(this, "+LT;C(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, "1]51");
      }
      call(this, "0BDGC");
    });
    set(r1, "0BDGC", function f245() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      if (get(this, ";AH0") != null) {
        r2 = 0;
        r3 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r2) < amount(r3)) {
          turn();
          r0 = r2;
          r2 = +amount(r0) + 1;
          r4 = r0;
          r5 = 0;
          r6 = get(read(clip, "=(,aA"), "[YyD-(");
          while (amount(r5) < amount(r6)) {
            turn();
            r0 = r5;
            r5 = +amount(r0) + 1;
            r7 = r0;
            r8 = get(get(get(this, ";AH0"), r4), r7);
            if (r8 != null) {
              call(r8, "8+C5");
            }
          }
        }
      } else {
        return undefined;
      }
    });
    set(r1, "0D 6", function f246() {
      let r2, t1, s0, r3, r4;
      if (call(this, "*bsU7")) {
        call(get(read(clip, "[8X6+"), "Mouse"), "hide");
        set(get(this, "3ZN*d"), "_x", get(get(this, "0o*6"), "_xmouse"));
        set(get(this, "3ZN*d"), "_y", get(get(this, "0o*6"), "_ymouse"));
        call(get(this, "3ZN*d"), "gotoAndStop", add(get(this, ",-ASl"), 1));
        set(get(this, "3ZN*d"), "_visible", true);
      } else {
        call(get(read(clip, "[8X6+"), "Mouse"), "show");
        set(get(this, "3ZN*d"), "_visible", false);
      }
      if (amount(get(this, "]pAH}")) > 0) {
        set(get(this, "-iB="), "_x", (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1) * amount(get(this, "]pAH}")));
        set(get(this, "-iB="), "_y", (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1) * amount(get(this, "]pAH}")));
        set(this, "]pAH}", amount(get(this, "]pAH}")) - amount(get(this, ";q24v")));
        if (!(amount(get(this, "]pAH}")) > 0)) {
          set(this, "]pAH}", 0);
          set(get(this, "-iB="), "_x", 0);
          set(get(this, "-iB="), "_y", 0);
        }
      }
      r2 = 0;
      while (amount(r2) < amount(get(get(this, "193_+"), "length"))) {
        turn();
        r3 = get(get(this, "193_+"), r2);
        call(r3, "nextFrame");
        if (!(amount(get(r3, "_currentframe")) < amount(get(r3, "_totalframes")))) {
          call(r3, "removeMovieClip");
          call(get(this, "193_+"), "splice", r2, 1);
          r2 = +amount(r2) - 1;
        }
        r2 = +amount(r2) + 1;
      }
      if (amount(get(get(this, "8[I17"), "length")) > 0) {
        r3 = call(get(this, "8[I17"), "5qt3+");
        if (call(r3, "play")) {
          call(r3, "7iP=3");
          call(r3, " tq5)");
          call(get(this, "8[I17"), "0ENPA", r3);
        }
        return undefined;
      } else {
        if (get(this, "(_ws=(")) {
          r3 = get(this, "-42*5");
          r4 = get(this, "1uZUH(");
          call(this, "9EYsH");
          if (r3) {
            call(read(clip, "}-VbH"), ",XIj,", r4);
          }
          set(this, "(_ws=(", false);
        }
        if (amount(get(get(this, "+}B("), "length")) > 0) {
          r3 = call(get(this, "+}B("), "iterator");
          while (call(r3, "1ll a")) {
            turn();
            r4 = call(r3, "7Y-7");
            if (call(r4, "play")) {
              call(r4, "7iP=3");
              call(r4, " tq5)");
              call(get(this, "+}B("), "0ENPA", r4);
            }
          }
          return undefined;
        } else {
          if (!call(read(clip, "}-VbH"), "9UeAW")) {
            call(get(this, "774e0("), "87vE7(");
          }
          t1 = !call(read(clip, "}-VbH"), "4mok0");
          s0 = t1;
          if (!t1) {
            s0 = !call(read(clip, "}-VbH"), "+4Z+[");
          }
          if (s0) {
            return undefined;
          } else if (get(this, "8+C5")) {
            return undefined;
          }
        }
      }
    });
    set(r1, "0o*6", null);
    set(r1, "*J,V{", null);
    set(r1, "}uID(", null);
    set(r1, "3ZN*d", null);
    set(r1, "*HfMs", null);
    set(r1, "9NYWM", null);
    set(r1, "-42*5", null);
    set(r1, "23ri)(", null);
    set(r1, "6K[*y", null);
    set(r1, " y[BL(", null);
    set(r1, "9WV5)", function f247(r2, r3) {
      let r4, t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, r5, r6, r7, r8, t13, t14, r9, r10, r11, s0, r12, r13, r14, r15, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25;
      call(this, ";g(tG(");
      if (get(this, "8+C5")) {
        return undefined;
      } else {
        set(get(this, "*HfMs"), "_visible", false);
        set(this, "8+C5", true);
        if (!(amount(get(this, ",-ASl")) < 0)) {
          call(this, " s7Z8(", false);
          r4 = get(this, ",-ASl");
          if (r4 == get(get(read(clip, "9rtK-("), "[u3Kg"), 1)) {
            t24 = call(read(clip, "[Zk"), "(aegX", r2, r3, get(this, ",-ASl"), get(this, "{9,B"));
            t25 = read(clip, "}-VbH");
            call(t25, ",XIj,", t24);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "77Y"), 1)) {
            t18 = add(call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "*d+MD(")), 2);
            t19 = get(this, "{9,B");
            t20 = get(this, ",-ASl");
            t21 = read(clip, "[Zk");
            t22 = call(t21, "*I ap", r2, r3, t20, t19, t18);
            t23 = read(clip, "}-VbH");
            call(t23, ";ptpb", t22);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "(hb"), 1)) {
            t16 = call(read(clip, "[Zk"), "]{Lfa", r2, r3, get(this, ",-ASl"), get(this, "{9,B"));
            t17 = read(clip, "}-VbH");
            call(t17, ",XIj,", t16);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "7GcS;"), 1)) {
            label3: {
              r5 = call(read(clip, "Math"), "floor", amount(get(read(clip, "=(,aA"), "+Ropu")) / 2);
              r6 = add(r5, call(read(clip, "3Wt"), "random", add(r5, 1)));
              r7 = amount(get(read(clip, "=(,aA"), "+Ropu")) - amount(r6);
              r8 = null;
              if (amount(r7) > 0) {
                r9 = r7;
                r8 = create(read(clip, "Array"));
                r10 = create(read(clip, "Array"));
                r11 = false;
                if (amount(r3) % 2 == 0) {
                  s0 = get(read(clip, "=(,aA"), "+JerT");
                } else {
                  s0 = get(read(clip, "=(,aA"), "*JerT");
                }
                r12 = s0;
                for (;;) {
                  turn();
                  if (amount(r9) > 0) {
                    r11 = false;
                    r13 = get(r12, call(read(clip, "3Wt"), "random", get(r12, "length")));
                    r14 = 0;
                    while (amount(r14) < amount(get(r10, "length"))) {
                      turn();
                      r15 = get(r10, r14);
                      r14 = +amount(r14) + 1;
                      t15 = get(r15, "_propfixed0") == get(r13, "_propfixed0");
                      s0 = t15;
                      if (t15) {
                        s0 = get(r15, "_propfixed1") == get(r13, "_propfixed1");
                      }
                      if (s0) {
                        r11 = true;
                      }
                    }
                    if (!r11) {
                      call(r8, "push", r13);
                    }
                    r9 = +amount(r9) - 1;
                  } else {
                    break label3;
                  }
                }
              }
            }
            t13 = call(read(clip, "[Zk"), "{PDH7(", r2, r3, get(this, ",-ASl"), get(this, "{9,B"), r6, r7, r8);
            t14 = read(clip, "}-VbH");
            call(t14, ";ptpb", t13);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "{CoR9"), 1)) {
            t11 = call(read(clip, "[Zk"), "5BWQ-", r2, r3, get(this, ",-ASl"), get(this, "{9,B"));
            t12 = read(clip, "}-VbH");
            call(t12, ";ptpb", t11);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "83xqo"), 1)) {
            t9 = call(read(clip, "[Zk"), "2yq[x", r2, r3, get(this, ",-ASl"), get(this, "{9,B"));
            t10 = read(clip, "}-VbH");
            call(t10, ",XIj,", t9);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "65eqN"), 1)) {
            if (call(this, "(0JlT")) {
              return undefined;
            } else {
              t7 = call(read(clip, "[Zk"), "0mqz+(", r2, r3, get(get(this, "6K[*y"), 0), get(this, "{9,B"), get(this, ",-ASl"));
              t8 = read(clip, "}-VbH");
              call(t8, ",XIj,", t7);
              return undefined;
            }
          } else if (r4 == get(get(read(clip, "9rtK-("), "7h)iI("), 1)) {
            t5 = call(read(clip, "[Zk"), "0VyZ_", r2, r3, get(this, ",-ASl"), get(this, "{9,B"));
            t6 = read(clip, "}-VbH");
            call(t6, ";ptpb", t5);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "4aC]"), 1)) {
            t3 = call(read(clip, "[Zk"), "6Fjy8(", r2, r3, get(this, ",-ASl"), get(this, "{9,B"));
            t4 = read(clip, "}-VbH");
            call(t4, ",XIj,", t3);
            return undefined;
          } else if (r4 == get(get(read(clip, "9rtK-("), "9nW"), 1)) {
            return undefined;
          }
        }
        t1 = call(read(clip, "[Zk"), "0mqz+(", r2, r3, get(get(this, "6K[*y"), 0), get(this, "{9,B"), -1);
        t2 = read(clip, "}-VbH");
        call(t2, ";ptpb", t1);
      }
    });
    set(r1, "9EYsH", function f248() {
      call(this, "3CfVp");
      call(this, "994N=(");
      set(this, "-42*5", false);
      set(this, "1uZUH(", null);
      set(this, ",-ASl", -1);
      set(this, "8+C5", false);
      call(read(clip, "}-VbH"), "5nwDR", false);
    });
    set(r1, ")Kw3;", function f249() {
      call(read(clip, "}-VbH"), "7T4cF(");
      call(this, " tq5)");
    });
    set(r1, "+oD9l", function f250(r2, r3) {
      let t1, s0, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      if (get(r3, 1) != get(get(read(clip, "[Zk"), "3bVpm"), 1)) {
        t1 = !get(this, ";P+jG(");
        s0 = t1;
        if (t1) {
          s0 = amount(get(this, "*d kn")) > amount(get(this, "{9S8O"));
        }
        if (s0) {
          set(this, ";P+jG(", true);
        }
      }
      r4 = -1;
      r5 = r3;
      r6 = get(r5, 1);
      if (r6 === 0) {
        r6 = get(r5, 2);
        r7 = get(r5, 3);
        r8 = get(r5, 4);
        r9 = get(r5, 5);
        r10 = get(r5, 6);
        r11 = get(r5, 7);
        r12 = get(r5, 8);
        r13 = get(r5, 9);
        set(this, "{9,B", !r2);
        if (r11) {
          set(read(clip, "=(,aA"), "37svr", get(read(clip, "3xFoF("), ",B]dM"));
        } else {
          set(read(clip, "=(,aA"), "37svr", get(read(clip, "3xFoF("), "[]zS"));
        }
        set(this, "{9S8O", r12);
        set(this, "*S4y5", r13);
        if (get(this, "{9,B")) {
          call(read(clip, "}-VbH"), "0UN5I", get(read(clip, "=(,aA"), "}A)SZ"), get(read(clip, "=(,aA"), "{A)SZ"));
          set(this, "6K[*y", r7);
          set(this, "7fkKK", r8);
          set(this, " y[BL(", r9);
          set(this, "2]}[0", r10);
        } else {
          call(read(clip, "}-VbH"), "0UN5I", get(read(clip, "=(,aA"), "{A)SZ"), get(read(clip, "=(,aA"), "}A)SZ"));
          set(this, "6K[*y", r8);
          set(this, "7fkKK", r7);
          set(this, " y[BL(", r10);
          set(this, "2]}[0", r9);
        }
        call(this, "5-nIJ");
        call(this, "4pw(b", r6);
        call(this, "{+Sn=", r2);
        call(this, "3CfVp");
        set(this, "*d kn", 1);
        call(this, "3wF;4", r2);
        return undefined;
      } else {
        if (r6 === 1) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r10 = get(r5, 6);
          r4 = r10;
        } else if (r6 === 2) {
          r6 = get(r5, 2);
          r4 = r6;
          set(this, "*d kn", +amount(get(this, "*d kn")) - 1);
        } else if (r6 === 3) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r10 = get(r5, 6);
          r11 = get(r5, 7);
          r12 = get(r5, 8);
          r4 = r8;
        } else if (r6 === 4) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r4 = r8;
        } else if (r6 === 6) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r4 = r8;
          set(this, "*d kn", +amount(get(this, "*d kn")) - 1);
        } else if (r6 === 10) {
          return undefined;
        } else if (r6 === 7) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r4 = r8;
          set(this, "*d kn", +amount(get(this, "*d kn")) - 1);
        } else if (r6 === 8) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r4 = r8;
        } else if (r6 === 5) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r10 = get(r5, 6);
          r4 = r8;
        } else if (r6 === 9) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r4 = r8;
        } else if (r6 === 11) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          r9 = get(r5, 5);
          r4 = r8;
        } else if (r6 === 12) {
          r6 = get(r5, 2);
          r7 = get(r5, 3);
          r8 = get(r5, 4);
          set(this, "*d kn", +amount(get(this, "*d kn")) - 1);
        }
        call(read(clip, "}-VbH"), "5nwDR", true);
        set(this, "-42*5", r2);
        set(this, "1uZUH(", r3);
        set(this, "*d kn", +amount(get(this, "*d kn")) + 1);
        call(this, "}4iCI(", r4);
      }
    });
    set(r1, "+Du}V", function f251() {
      call(this, "3CfVp");
    });
    set(r1, "4fHu{", function f252() {
    });
    set(r1, "8Z[e,(", function f253(r2) {
      let t1, t2;
      t1 = callValue(read(clip, "]6=8H("), ")Kw3;", this);
      t2 = get(read(clip, " D(1"), "{-kxL");
      call(t2, ",Hwi)", t1, 2000);
    });
    set(r1, "=yTeD", null);
    set(r1, "7fkKK", null);
    set(r1, "2]}[0", null);
    set(r1, ")zyDn", null);
    set(r1, "1ZoMK", null);
    set(r1, "+LT;C(", null);
    set(r1, "3wF;4", function f254(r2) {
      let v7_K, t1, t2, r3;
      call(read(clip, "}-VbH"), "5nwDR", true);
      set(this, "8+C5", true);
      v7_K = this;
      call(this, "(-Y}8");
      if (r2) {
        t1 = create(read(clip, "0qYK2"), this);
        t2 = get(this, "+}B(");
        call(t2, "push", t1);
        r3 = create(read(clip, "6F F9"), this, 1);
        set(r3, "7iP=3", function f256() {
          call(v7_K, "{2DuE(");
          set(v7_K, "8+C5", false);
          call(read(clip, "}-VbH"), "5nwDR", false);
        });
        call(get(this, "+}B("), "push", r3);
      } else {
        call(get(this, ")zyDn"), "2)}s]");
        set(get(this, ")zyDn"), "7iP=3", function f255() {
          set(v7_K, "8+C5", false);
          call(read(clip, "}-VbH"), "5nwDR", false);
        });
        call(get(this, "+}B("), "push", get(this, ")zyDn"));
      }
    });
    set(r1, "}4iCI(", function f257(v8_8, v9_B2) {
      let v10_IH1, v11_boDY, v12_K, v13_njth, v14_9, v15_7Q, t1, s0, r2, r3, r4, r5, r6, r7, t2, t3, r8, r9, r10, t4, t5, r11, r12, r13, r14, r15, r16, r17, r18, t6, t7, t8, t9, t10, t11, t12, t13, r0;
      if (v8_8 == null) {
        v8_8 = -1;
      }
      if (get(this, "1uZUH(") != null) {
        label3: {
          if (amount(v8_8) > 0) {
            if (get(this, "-42*5")) {
              r2 = 0;
              r3 = get(get(this, " y[BL("), "length");
              while (amount(r2) < amount(r3)) {
                turn();
                r0 = r2;
                r2 = +amount(r0) + 1;
                r4 = r0;
                r5 = get(get(this, " y[BL("), r4);
                if (r5 == add(v8_8, 1)) {
                  call(get(this, " y[BL("), "splice", r4, 1);
                  break;
                }
              }
            } else {
              r2 = 0;
              r3 = get(get(this, "2]}[0"), "length");
              for (;;) {
                turn();
                if (amount(r2) < amount(r3)) {
                  r0 = r2;
                  r2 = +amount(r0) + 1;
                  r4 = r0;
                  r5 = get(get(this, "2]}[0"), r4);
                  if (r5 == add(v8_8, 1)) {
                    call(get(this, "2]}[0"), "splice", r4, 1);
                    break label3;
                  }
                } else {
                  break label3;
                }
              }
            }
          }
        }
        t1 = !get(this, "1ZoMK");
        s0 = t1;
        if (t1) {
          s0 = !(amount(v8_8) < 0);
        }
        if (s0) {
          v12_K = this;
          r2 = create(read(clip, "6Mt+H("), this, v8_8);
          set(r2, "7iP=3", function f283() {
            set(v12_K, "1ZoMK", true);
            call(v12_K, "}4iCI(", v8_8);
          });
          call(get(this, "+}B("), "push", r2);
          return undefined;
        } else {
          set(this, "1ZoMK", false);
          r2 = get(this, "1uZUH(");
          r3 = get(r2, 1);
          if (r3 === 0) {
            r3 = get(r2, 2);
            r4 = get(r2, 3);
            r5 = get(r2, 4);
            r6 = get(r2, 5);
            r7 = get(r2, 6);
            r8 = get(r2, 7);
            r9 = get(r2, 8);
            r10 = get(r2, 9);
          } else if (r3 === 1) {
            r3 = get(r2, 2);
            r4 = get(r2, 3);
            r5 = get(r2, 4);
            r6 = get(r2, 5);
            v15_7Q = get(r2, 6);
            v10_IH1 = get(get(get(this, ";AH0"), r3), r4);
            call(v10_IH1, "4PUH1", r5);
            if (get(v10_IH1, "+YFB")) {
              call(v10_IH1, "0m5{=(", r6);
              v12_K = this;
              call(v10_IH1, "8[I17", function f278() {
                call(v10_IH1, "=4Ihs");
              });
              call(v10_IH1, ")aI76(");
              r7 = create(read(clip, "6Mt+H("), this, get(get(read(clip, "9rtK-("), "4aC]"), 1));
              if (v15_7Q != get(get(read(clip, "9rtK-("), "65eqN"), 1)) {
                set(r7, "7iP=3", function f281() {
                  call(v10_IH1, "8[I17", function f282() {
                    call(v12_K, ",+cN0(", v10_IH1, 0 - amount(get(read(clip, "=(,aA"), "38;mB")));
                    if (amount(get(v10_IH1, "}[R4,(")) < amount(get(read(clip, "=(,aA"), "38;mB"))) {
                      call(v10_IH1, "{L 35");
                    } else {
                      call(v10_IH1, "4PUH1", amount(get(v10_IH1, "}[R4,(")) - amount(get(read(clip, "=(,aA"), "38;mB")));
                      call(v10_IH1, "=4Ihs");
                    }
                  });
                  call(v12_K, "]H-U-(", v15_7Q, v9_B2);
                });
              } else {
                set(r7, "7iP=3", function f279() {
                  call(v10_IH1, "8[I17", function f280() {
                    call(v12_K, ",+cN0(", v10_IH1, 0 - amount(get(read(clip, "=(,aA"), "38;mB")));
                    if (amount(get(v10_IH1, "}[R4,(")) < amount(get(read(clip, "=(,aA"), "38;mB"))) {
                      call(v10_IH1, "{L 35");
                    } else {
                      call(v10_IH1, "4PUH1", amount(get(v10_IH1, "}[R4,(")) - amount(get(read(clip, "=(,aA"), "38;mB")));
                      call(v10_IH1, "=4Ihs");
                    }
                    set(v12_K, ",-ASl", -1);
                    call(v12_K, "3CfVp");
                    set(v12_K, "1uZUH(", null);
                    if (get(v12_K, "-42*5")) {
                      call(v12_K, "1tDf3", v15_7Q);
                      set(v12_K, "-42*5", false);
                      call(v12_K, "{2DuE(");
                    }
                    set(v12_K, "8+C5", false);
                    call(read(clip, "}-VbH"), "5nwDR", false);
                  });
                });
              }
              call(get(this, "+}B("), "push", r7);
              return undefined;
            } else {
              r7 = this;
              if (amount(get(v10_IH1, "}[R4,(")) > 0) {
                call(v10_IH1, "0m5{=(", r6);
                call(v10_IH1, "8[I17", function f277() {
                  call(v10_IH1, "=4Ihs");
                });
              } else {
                call(v10_IH1, "8[I17", function f276() {
                  call(v10_IH1, "{L 35");
                });
              }
              call(this, ")zftr", v10_IH1);
              if (get(this, "-42*5")) {
                call(get(this, "6K[*y"), "splice", 0, 1);
              } else {
                call(get(this, "7fkKK"), "splice", 0, 1);
              }
              if (get(this, "{9,B")) {
                call(get(this, "9-0n;"), "4PUH1", get(get(this, "6K[*y"), 0), get(get(this, "6K[*y"), 1));
              } else {
                call(get(this, "6WPi,"), "4PUH1", get(get(this, "6K[*y"), 0), get(get(this, "6K[*y"), 1));
              }
              if (amount(v15_7Q) > 0) {
                if (v15_7Q != get(get(read(clip, "9rtK-("), "65eqN"), 1)) {
                  set(this, ",-ASl", -1);
                  call(this, "1tDf3", v15_7Q);
                } else {
                  set(this, ",-ASl", -1);
                  call(this, "3CfVp");
                  set(this, "1uZUH(", null);
                  if (get(this, "-42*5")) {
                    call(this, "1tDf3", v15_7Q);
                    set(this, "-42*5", false);
                    call(this, "{2DuE(");
                  }
                  set(this, "8+C5", false);
                  call(read(clip, "}-VbH"), "5nwDR", false);
                  return undefined;
                }
              }
              set(this, "(_ws=(", true);
              set(this, "1uZUH(", call(read(clip, "[Zk"), "8CsXy", v15_7Q, v9_B2, { "_propfixed0": get(v10_IH1, "_propfixed0"), "_propfixed1": get(v10_IH1, "_propfixed1") }));
              return undefined;
            }
          } else if (r3 === 2) {
            r3 = get(r2, 2);
            if (get(this, "-42*5")) {
              call(get(this, "6K[*y"), "splice", 0, 1);
            } else {
              call(get(this, "7fkKK"), "splice", 0, 1);
            }
            if (get(this, "{9,B")) {
              call(get(this, "9-0n;"), "4PUH1", get(get(this, "6K[*y"), 0), get(get(this, "6K[*y"), 1));
            } else {
              call(get(this, "6WPi,"), "4PUH1", get(get(this, "6K[*y"), 0), get(get(this, "6K[*y"), 1));
            }
            set(this, "1uZUH(", null);
            if (get(this, "-42*5")) {
              call(this, "1tDf3", r3);
              if (call(this, "2CTJ*(")) {
                set(this, ",-ASl", -1);
                set(this, "-42*5", false);
                call(this, "{2DuE(");
              } else {
                set(this, "8+C5", false);
                call(read(clip, "}-VbH"), "5nwDR", false);
                call(read(clip, "}-VbH"), ";ptpb", get(read(clip, "[Zk"), ",3M_(("));
                return undefined;
              }
            }
            set(this, "8+C5", false);
            call(read(clip, "}-VbH"), "5nwDR", false);
            return undefined;
          } else if (r3 === 3) {
            r3 = get(r2, 2);
            r4 = get(r2, 3);
            r5 = get(r2, 4);
            r6 = get(r2, 5);
            r7 = get(r2, 6);
            r8 = get(r2, 7);
            r9 = get(r2, 8);
            v10_IH1 = get(get(get(this, ";AH0"), r3), r4);
            r10 = 0;
            t4 = call(read(clip, "Math"), "min", r7, get(v10_IH1, "}[R4,("));
            t5 = read(clip, "3Wt");
            v14_9 = call(t5, "9n6", t4);
            v12_K = this;
            call(v10_IH1, ",{6cG(", amount(get(v10_IH1, "}[R4,(")) - amount(v14_9));
            if (amount(get(v10_IH1, "}[R4,(")) > 0) {
              call(v10_IH1, "8[I17", function f275() {
                call(v12_K, ",+cN0(", v10_IH1, 0 - amount(v14_9));
                call(v10_IH1, "=4Ihs");
                call(v12_K, "4fYp5", 2);
              });
            } else {
              call(v10_IH1, "8[I17", function f266() {
                call(v12_K, ",+cN0(", v10_IH1, 0 - amount(v14_9));
                call(v10_IH1, "{L 35");
                call(v12_K, "4fYp5", 2);
              });
              r10 = 1;
            }
            label5: {
              if (amount(r8) > 0) {
                r11 = 0;
                r12 = 0;
                r13 = 0;
                for (;;) {
                  turn();
                  if (amount(r13) < amount(get(r9, "length"))) {
                    r14 = get(r9, r13);
                    r13 = +amount(r13) + 1;
                    r15 = add(get(v10_IH1, "_propfixed0"), get(r14, "_propfixed0"));
                    r16 = add(get(v10_IH1, "_propfixed1"), get(r14, "_propfixed1"));
                    r17 = [get(get(get(this, ";AH0"), r15), r16)];
                    if (get(r17, 0) != null) {
                      if (amount(get(get(r17, 0), "}[R4,(")) > 0) {
                        if (!get(get(r17, 0), " 1BD")) {
                          if (!get(get(r17, 0), "0W=5i")) {
                            if (!get(get(r17, 0), "2uz-M")) {
                              call(get(r17, 0), ",{6cG(", amount(get(get(r17, 0), "}[R4,(")) - 1);
                              r18 = [this];
                              if (get(get(r17, 0), "+shw_")) {
                                if (amount(get(get(r17, 0), "}[R4,(")) > 0) {
                                  t12 = callValue(function f273(v22_6UA, v23) {
                                    return function f274() {
                                      call(get(v22_6UA, 0), ",+cN0(", get(v23, 0), -1);
                                      call(get(v23, 0), "=4Ihs");
                                      call(get(v22_6UA, 0), "4fYp5", 1);
                                    };
                                  }, r18, r17);
                                  t13 = get(r17, 0);
                                  call(t13, "8[I17", t12);
                                } else {
                                  t10 = callValue(function f271(v20_6UA, v21) {
                                    return function f272() {
                                      call(get(v20_6UA, 0), ",+cN0(", get(v21, 0), -1);
                                      call(get(v21, 0), "{L 35");
                                      call(get(v21, 0), "=4Ihs");
                                      call(get(v20_6UA, 0), "4fYp5", 1);
                                    };
                                  }, r18, r17);
                                  t11 = get(r17, 0);
                                  call(t11, "8[I17", t10);
                                }
                              } else if (amount(get(get(r17, 0), "}[R4,(")) > 0) {
                                t8 = callValue(function f269(v18_6UA, v19) {
                                  return function f270() {
                                    call(get(v18_6UA, 0), ",+cN0(", get(v19, 0), -1);
                                    call(get(v19, 0), "=4Ihs");
                                    call(get(v18_6UA, 0), "4fYp5", 1);
                                  };
                                }, r18, r17);
                                t9 = get(r17, 0);
                                call(t9, "8[I17", t8);
                              } else {
                                t6 = callValue(function f267(v16_6UA, v17) {
                                  return function f268() {
                                    call(get(v16_6UA, 0), ",+cN0(", get(v17, 0), -1);
                                    call(get(v17, 0), "{L 35");
                                    call(get(v17, 0), "=4Ihs");
                                    call(get(v16_6UA, 0), "4fYp5", 1);
                                  };
                                }, r18, r17);
                                t7 = get(r17, 0);
                                call(t7, "8[I17", t6);
                              }
                            }
                          }
                        }
                      }
                    }
                  } else {
                    break label5;
                  }
                }
              }
            }
            set(this, "(_ws=(", true);
            set(this, "1uZUH(", call(read(clip, "[Zk"), "8CsXy", r5, v9_B2, { "_propfixed0": get(v10_IH1, "_propfixed0"), "_propfixed1": get(v10_IH1, "_propfixed1") }));
            return undefined;
          } else if (r3 === 4) {
            r3 = get(r2, 2);
            r4 = get(r2, 3);
            r5 = get(r2, 4);
            r6 = get(r2, 5);
            v10_IH1 = get(get(get(this, ";AH0"), r3), r4);
            v12_K = this;
            v13_njth = get(v10_IH1, "}[R4,(");
            call(v10_IH1, ",{6cG(", 0);
            call(v10_IH1, "8[I17", function f265() {
              call(v12_K, ",+cN0(", v10_IH1, 0 - amount(v13_njth));
            });
            call(this, "}Z81-", "fx_arma", add(get(get(v10_IH1, "}J"), "_x"), 25), add(get(get(v10_IH1, "}J"), "_y"), 25));
            set(v10_IH1, "0W=5i", true);
            call(v10_IH1, "=4Ihs");
            call(this, "4fYp5", 4, 0.1);
            call(this, "5Yry+(", v10_IH1);
            set(this, "(_ws=(", true);
            set(this, "1uZUH(", call(read(clip, "[Zk"), "8CsXy", r5, v9_B2, { "_propfixed0": get(v10_IH1, "_propfixed0"), "_propfixed1": get(v10_IH1, "_propfixed1") }));
            return undefined;
          } else if (r3 === 6) {
            r3 = get(r2, 2);
            r4 = get(r2, 3);
            r5 = get(r2, 4);
            r6 = get(r2, 5);
            v10_IH1 = get(get(get(this, ";AH0"), r3), r4);
            call(this, "4fYp5", 1);
            call(v10_IH1, ",{6cG(", amount(get(v10_IH1, "}[R4,(")) - 1);
            if (amount(get(v10_IH1, "}[R4,(")) > 0) {
              v12_K = this;
              call(v10_IH1, "8[I17", function f264() {
                call(v12_K, ",+cN0(", v10_IH1, -1);
                call(v10_IH1, "=4Ihs");
              });
            } else {
              v12_K = this;
              call(v10_IH1, "8[I17", function f263() {
                call(v12_K, ",+cN0(", v10_IH1, -1);
                call(v10_IH1, "{L 35");
              });
            }
            call(this, "3CfVp");
            call(this, "994N=(");
            set(this, "1uZUH(", null);
            if (get(this, "-42*5")) {
              call(this, "1tDf3", r5);
              if (call(this, "2CTJ*(")) {
                set(this, ",-ASl", -1);
                set(this, "-42*5", false);
                call(this, "{2DuE(");
              } else {
                set(this, "8+C5", false);
                call(read(clip, "}-VbH"), "5nwDR", false);
                call(read(clip, "}-VbH"), ";ptpb", get(read(clip, "[Zk"), ",3M_(("));
                return undefined;
              }
            }
            set(this, "8+C5", false);
            call(read(clip, "}-VbH"), "5nwDR", false);
            return undefined;
          } else if (r3 !== 10) {
            if (r3 === 12) {
              r3 = get(r2, 2);
              r4 = get(r2, 3);
              r5 = get(r2, 4);
              call(this, "*Q*e*", r3, r4, r5);
              return undefined;
            } else if (r3 === 7) {
              r3 = get(r2, 2);
              r4 = get(r2, 3);
              r5 = get(r2, 4);
              r6 = get(r2, 5);
              v10_IH1 = get(get(get(this, ";AH0"), r3), r4);
              v12_K = this;
              call(v10_IH1, ",{6cG(", add(get(v10_IH1, "}[R4,("), 1));
              call(v10_IH1, "8[I17", function f262() {
                call(v10_IH1, "=4Ihs");
                call(v12_K, ",+cN0(", v10_IH1, 1);
              });
              call(this, "3CfVp");
              call(this, "994N=(");
              set(this, "1uZUH(", null);
              if (get(this, "-42*5")) {
                call(this, "1tDf3", r5);
                if (call(this, "2CTJ*(")) {
                  set(this, ",-ASl", -1);
                  set(this, "-42*5", false);
                  call(this, "{2DuE(");
                } else {
                  set(this, "8+C5", false);
                  call(read(clip, "}-VbH"), "5nwDR", false);
                  call(read(clip, "}-VbH"), ";ptpb", get(read(clip, "[Zk"), ",3M_(("));
                  return undefined;
                }
              }
              set(this, "8+C5", false);
              call(read(clip, "}-VbH"), "5nwDR", false);
              return undefined;
            } else if (r3 === 8) {
              r3 = get(r2, 2);
              r4 = get(r2, 3);
              r5 = get(r2, 4);
              r6 = get(r2, 5);
              return undefined;
            } else if (r3 === 5) {
              r3 = get(r2, 2);
              r4 = get(r2, 3);
              r5 = get(r2, 4);
              r6 = get(r2, 5);
              v11_boDY = get(r2, 6);
              v10_IH1 = get(get(get(this, ";AH0"), r3), r4);
              if (amount(v11_boDY) > amount(get(v10_IH1, "}[R4,("))) {
                v11_boDY = get(v10_IH1, "}[R4,(");
              }
              call(v10_IH1, ",{6cG(", amount(get(v10_IH1, "}[R4,(")) - amount(v11_boDY));
              v12_K = this;
              if (amount(get(v10_IH1, "}[R4,(")) > 0) {
                call(v10_IH1, "8[I17", function f261() {
                  call(v12_K, ",+cN0(", v10_IH1, 0 - amount(v11_boDY));
                  call(v10_IH1, "=4Ihs");
                });
              } else {
                call(v10_IH1, "8[I17", function f260() {
                  call(v12_K, ",+cN0(", v10_IH1, 0 - amount(v11_boDY));
                  call(v10_IH1, "{L 35");
                  call(v10_IH1, "=4Ihs");
                });
              }
              set(this, "(_ws=(", true);
              set(this, "1uZUH(", call(read(clip, "[Zk"), "8CsXy", r5, v9_B2, { "_propfixed0": get(v10_IH1, "_propfixed0"), "_propfixed1": get(v10_IH1, "_propfixed1") }));
              return undefined;
            } else if (r3 === 9) {
              r3 = get(r2, 2);
              r4 = get(r2, 3);
              r5 = get(r2, 4);
              r6 = get(r2, 5);
              v10_IH1 = get(get(get(this, ";AH0"), r3), r4);
              call(v10_IH1, "8[I17", function f259() {
                call(v10_IH1, "5KS42", true);
              });
              t2 = call(read(clip, "[Zk"), "8CsXy", r5, v9_B2, { "_propfixed0": get(v10_IH1, "_propfixed0"), "_propfixed1": get(v10_IH1, "_propfixed1") });
              t3 = read(clip, "}-VbH");
              call(t3, ",XIj,", t2);
              return undefined;
            } else if (r3 === 11) {
              r3 = get(r2, 2);
              r4 = get(r2, 3);
              r5 = get(r2, 4);
              r6 = get(r2, 5);
              r7 = get(get(get(this, ";AH0"), r3), r4);
              call(r7, "(Pvz=(");
              if (get(this, "-42*5")) {
                call(r7, "8[I17", function f258() {
                });
              }
              call(this, "3CfVp");
              call(this, "994N=(");
              set(this, "1uZUH(", null);
              if (get(this, "-42*5")) {
                call(this, "1tDf3", r5);
                if (call(this, "2CTJ*(")) {
                  set(this, ",-ASl", -1);
                  set(this, "-42*5", false);
                  call(this, "{2DuE(");
                } else {
                  set(this, "8+C5", false);
                  call(read(clip, "}-VbH"), "5nwDR", false);
                  call(read(clip, "}-VbH"), ";ptpb", get(read(clip, "[Zk"), ",3M_(("));
                  return undefined;
                }
              }
              set(this, "8+C5", false);
              call(read(clip, "}-VbH"), "5nwDR", false);
              return undefined;
            } else if (r3 === 13) {
              call(this, "]H-U-(");
              return undefined;
            }
          }
        }
      } else {
        return undefined;
      }
    });
    set(r1, "234X=(", function f284(r2) {
      let r3, t1, t2;
      call(this, ";g(tG(");
      if (call(read(clip, "}-VbH"), "+4Z+[")) {
        if (get(this, "8+C5")) {
          return undefined;
        } else {
          r3 = r2;
          if (r3 == get(get(read(clip, "9rtK-("), "7h)iI("), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
            call(this, "7y{3s");
          } else if (r3 == get(get(read(clip, "9rtK-("), "[u3Kg"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
          } else if (r3 == get(get(read(clip, "9rtK-("), "(hb"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
            call(this, "1h2,P");
          } else if (r3 == get(get(read(clip, "9rtK-("), "77Y"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
            call(this, "1h2,P");
          } else if (r3 == get(get(read(clip, "9rtK-("), "7GcS;"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
            call(this, "1h2,P");
          } else if (r3 == get(get(read(clip, "9rtK-("), "{CoR9"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
            call(this, ")4[fn");
          } else if (r3 == get(get(read(clip, "9rtK-("), "83xqo"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
            call(this, "7y{3s");
          } else if (r3 == get(get(read(clip, "9rtK-("), "65eqN"), 1)) {
            if (call(this, "(0JlT")) {
              return undefined;
            } else {
              set(this, ",-ASl", r2);
              call(this, "}VVbS", r2);
            }
          } else if (r3 == get(get(read(clip, "9rtK-("), "9nW"), 1)) {
            set(this, "8+C5", true);
            t1 = call(read(clip, "[Zk"), "+nPx,(", r2);
            t2 = read(clip, "}-VbH");
            call(t2, ",XIj,", t1);
          } else if (r3 == get(get(read(clip, "9rtK-("), "4aC]"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
            call(this, "2w-FA(");
          } else if (r3 == get(get(read(clip, "9rtK-("), "[u3Kg"), 1)) {
            set(this, ",-ASl", r2);
            call(this, "}VVbS", r2);
          }
        }
      } else {
        return undefined;
      }
    });
    set(r1, "]H-U-(", function f285(r2, r3) {
      let v24_K, v25_6UA, t1, s0, t2, t3, t4, t5, r4, r5, t6, t7;
      if (r2 == null) {
        r2 = -1;
      }
      t1 = get(this, "-42*5");
      s0 = t1;
      if (t1) {
        t7 = !call(this, "0+4Vg");
        s0 = t7;
        if (t7) {
          s0 = !get(read(clip, "=(,aA"), " yyYK(");
        }
      }
      if (s0) {
        t6 = call(this, " rudK", get(this, " y[BL("));
        s0 = t6;
        if (t6) {
          s0 = !call(this, " rudK", get(this, "2]}[0"));
        }
        if (s0) {
          call(this, "1tDf3", r2);
          set(this, ",-ASl", -1);
          set(this, "-42*5", false);
          call(this, "{2DuE(");
          set(this, "8+C5", false);
          call(read(clip, "}-VbH"), "5nwDR", false);
          return undefined;
        }
      }
      v24_K = this;
      if (get(this, "-42*5")) {
        call(this, "1tDf3", r2);
        call(get(this, ")zyDn"), "2)}s]");
        set(get(this, ")zyDn"), "7iP=3", function f290() {
          call(v24_K, "(-Y}8");
          call(v24_K, "9EYsH");
        });
        call(get(this, "+}B("), "push", get(this, ")zyDn"));
        return undefined;
      } else {
        v25_6UA = this;
        t2 = create(read(clip, "0qYK2"), this);
        t3 = get(this, "+}B(");
        call(t3, "push", t2);
        call(get(this, ")zyDn"), "*CChT");
        set(get(this, ")zyDn"), "7iP=3", function f286() {
        });
        call(get(this, "+}B("), "push", get(this, ")zyDn"));
        t4 = !get(this, "-42*5");
        s0 = t4;
        if (t4) {
          s0 = get(this, "*d kn") == get(this, "{9S8O");
        }
        if (!s0) {
          t5 = !get(this, "-42*5");
          s0 = t5;
          if (t5) {
            s0 = get(this, "*d kn") == add(get(this, "{9S8O"), 1);
          }
        }
        if (s0) {
          r4 = create(read(clip, "[)QUB"), this, call(get(this, "32"), "18wU*", get(read(clip, "=(,aA"), "=]uE2")), 3);
          set(r4, "7iP=3", function f288() {
          });
          call(get(this, "+}B("), "*](", r4);
          r5 = create(read(clip, ");t{K"), this);
          set(r5, "7iP=3", function f289() {
            call(v25_6UA, "{2DuE(");
            call(v25_6UA, "9EYsH");
          });
          call(get(this, "+}B("), "push", r5);
        } else {
          r4 = create(read(clip, "6F F9"), v25_6UA, get(v25_6UA, "*d kn"));
          set(r4, "7iP=3", function f287() {
            call(v25_6UA, "9EYsH");
            call(v25_6UA, "{2DuE(");
          });
          call(get(v25_6UA, "+}B("), "push", r4);
        }
      }
    });
    set(r1, "4Jv{G(", function f291() {
      let r2, r3, r0, r4, r5, r6, r7, r8;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r0 = r2;
        r2 = +amount(r0) + 1;
        r4 = r0;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(get(this, ";AH0"), r4), r7);
          if (r8 != null) {
            if (!get(r8, "0W=5i")) {
              if (!get(r8, " 1BD")) {
                if (amount(get(r8, "}[R4,(")) > 0) {
                  call(r8, "8+C5");
                } else {
                  call(r8, "]7CN6(");
                }
              }
            }
          }
        }
      }
    });
    set(r1, "-iB=", null);
    set(r1, "5DZk5", null);
    set(r1, "4fYp5", function f292(r2, r3) {
      if (r3 == null) {
        r3 = 0.1;
      }
      set(this, "]pAH}", r2);
      set(this, ";q24v", r3);
    });
    set(r1, "]pAH}", null);
    set(r1, ";q24v", null);
    set(r1, "{9,B", null);
    set(r1, "193_+", null);
    set(r1, "{2DuE(", function f293() {
      let r2, r3, r4;
      r2 = 0;
      r3 = get(this, "+LT;C(");
      while (amount(r2) < amount(get(r3, "length"))) {
        turn();
        r4 = get(r3, r2);
        r2 = +amount(r2) + 1;
        call(r4, ",93A");
      }
      call(this, ")NN6i");
      if (get(this, "{9,B")) {
        call(get(this, "9-0n;"), ",93A");
      } else {
        call(get(this, "6WPi,"), ",93A");
      }
      call(this, "4Jv{G(");
    });
    set(r1, "=T,uT", function f294(r2) {
      let r3;
      set(this, ",-ASl", -1);
      r3 = r2;
      if (r3 == get(get(read(clip, "9rtK-("), "{CoR9"), 1)) {
        call(this, "4Jv{G(");
      } else if (r3 == get(get(read(clip, "9rtK-("), "7GcS;"), 1)) {
        call(this, "4Jv{G(");
      } else if (r3 == get(get(read(clip, "9rtK-("), "(hb"), 1)) {
        call(this, "4Jv{G(");
      } else if (r3 == get(get(read(clip, "9rtK-("), "83xqo"), 1)) {
        call(this, "4Jv{G(");
      } else if (r3 == get(get(read(clip, "9rtK-("), "[u3Kg"), 1)) {
        call(this, "4Jv{G(");
      } else if (r3 == get(get(read(clip, "9rtK-("), "77Y"), 1)) {
        call(this, "4Jv{G(");
      }
      call(this, ")NN6i");
    });
    set(r1, "5Yry+(", function f295(r2) {
      let r3, s0, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, t1, r14, t2, t3, t4, t5, t6, t7;
      r3 = 0;
      if (amount(get(r2, "_propfixed1")) % 2 == 0) {
        s0 = get(read(clip, "=(,aA"), "+JerT");
      } else {
        s0 = get(read(clip, "=(,aA"), "*JerT");
      }
      r4 = s0;
      r5 = 0;
      r6 = 0;
      r7 = 0;
      r8 = 0;
      r9 = 0;
      while (amount(r9) < amount(get(r4, "length"))) {
        turn();
        r10 = get(r4, r9);
        r9 = +amount(r9) + 1;
        r11 = add(get(r2, "_propfixed0"), get(r10, "_propfixed0"));
        r12 = add(get(r2, "_propfixed1"), get(r10, "_propfixed1"));
        r13 = [get(get(get(this, ";AH0"), r11), r12)];
        if (get(r13, 0) != null) {
          if (!get(get(r13, 0), "0W=5i")) {
            if (!get(get(r13, 0), " 1BD")) {
              if (!get(get(r13, 0), "2uz-M")) {
                if (get(get(r13, 0), "}[R4,(") != 0) {
                  t1 = get(r13, 0);
                  set(t1, "}[R4,(", +amount(get(t1, "}[R4,(")) - 1);
                  if (get(get(r13, 0), "+shw_")) {
                    if (!(amount(get(get(r13, 0), "}[R4,(")) > 0)) {
                      r14 = [this];
                      t6 = callValue(function f300(v30_K, v31) {
                        return function f301() {
                          call(get(v30_K, 0), ",+cN0(", get(v31, 0), -1);
                          call(get(v31, 0), "{L 35");
                        };
                      }, r14, r13);
                      t7 = get(r13, 0);
                      call(t7, "8[I17", t6);
                    }
                  } else if (amount(get(get(r13, 0), "}[R4,(")) > 0) {
                    r14 = [this];
                    t4 = callValue(function f298(v28_K, v29) {
                      return function f299() {
                        call(get(v28_K, 0), ",+cN0(", get(v29, 0), -1);
                        call(get(v29, 0), "4PUH1", get(get(v29, 0), "}[R4,("));
                        call(get(v29, 0), "=4Ihs");
                      };
                    }, r14, r13);
                    t5 = get(r13, 0);
                    call(t5, "8[I17", t4);
                  } else {
                    r14 = [this];
                    t2 = callValue(function f296(v26_K, v27) {
                      return function f297() {
                        call(get(v26_K, 0), ",+cN0(", get(v27, 0), -1);
                        call(get(v27, 0), "{L 35");
                      };
                    }, r14, r13);
                    t3 = get(r13, 0);
                    call(t3, "8[I17", t2);
                  }
                }
              }
            }
          }
        }
      }
    });
    set(r1, ")zftr", function f302(r2) {
      let r3, s0, r4, r5, r6, r7, r8, r9, t1, t2, t3, r10, t4, t5, r11, t6, t7, t8, t9, t10, t11, t12, t13, t14;
      r3 = 0;
      if (amount(get(r2, "_propfixed1")) % 2 == 0) {
        s0 = get(read(clip, "=(,aA"), "+JerT");
      } else {
        s0 = get(read(clip, "=(,aA"), "*JerT");
      }
      r4 = s0;
      r5 = 0;
      while (amount(r5) < amount(get(r4, "length"))) {
        turn();
        r6 = get(r4, r5);
        r5 = +amount(r5) + 1;
        r7 = add(get(r2, "_propfixed0"), get(r6, "_propfixed0"));
        r8 = add(get(r2, "_propfixed1"), get(r6, "_propfixed1"));
        r9 = [get(get(get(this, ";AH0"), r7), r8)];
        if (get(r9, 0) != null) {
          if (!get(get(r9, 0), "0W=5i")) {
            if (!get(get(r9, 0), " 1BD")) {
              if (get(get(r9, 0), "}[R4,(") != 0) {
                if (!get(get(r9, 0), "-[Dd9")) {
                  if (!get(get(r9, 0), "2uz-M")) {
                    t1 = !get(r2, "+shw_");
                    s0 = t1;
                    if (t1) {
                      t13 = !get(get(r9, 0), "+shw_");
                      s0 = t13;
                      if (t13) {
                        t14 = get(get(r9, 0), "{JTQ6");
                        s0 = t14;
                        if (t14) {
                          s0 = get(r2, "{JTQ6");
                        }
                      }
                    }
                    if (!s0) {
                      t2 = !get(r2, "+shw_");
                      s0 = t2;
                      if (t2) {
                        t11 = !get(get(r9, 0), "+shw_");
                        s0 = t11;
                        if (t11) {
                          t12 = !get(get(r9, 0), "{JTQ6");
                          s0 = t12;
                          if (t12) {
                            s0 = !get(r2, "{JTQ6");
                          }
                        }
                      }
                      if (!s0) {
                        t3 = get(get(r9, 0), "+YFB");
                        s0 = t3;
                        if (t3) {
                          t10 = !get(get(r9, 0), "{JTQ6");
                          s0 = t10;
                          if (t10) {
                            s0 = !get(r2, "{JTQ6");
                          }
                        }
                        if (!s0) {
                          if (amount(get(get(r9, 0), "}[R4,(")) < amount(get(r2, "}[R4,("))) {
                            r10 = call(get(r9, 0), "6{96a");
                            if (get(r2, "+shw_")) {
                              if (get(get(r9, 0), "+shw_")) {
                                continue;
                              } else {
                                call(get(r9, 0), "0GqmJ(");
                                t8 = callValue(function f307(v35) {
                                  return function f308() {
                                    call(get(v35, 0), "=4Ihs");
                                  };
                                }, r9);
                                t9 = get(r9, 0);
                                call(t9, "-vp-J", r10, t8);
                                continue;
                              }
                            } else if (get(get(r9, 0), "+shw_")) {
                              r11 = [this];
                              t6 = callValue(function f305(v33_K, v34) {
                                return function f306() {
                                  call(get(v33_K, 0), ",+cN0(", get(v34, 0), 0 - amount(get(get(v34, 0), "}[R4,(")));
                                  call(get(v34, 0), "{L 35");
                                };
                              }, r11, r9);
                              t7 = get(r9, 0);
                              call(t7, "8[I17", t6);
                              continue;
                            } else {
                              call(get(r9, 0), "{o]5L(");
                              t4 = callValue(function f303(v32) {
                                return function f304() {
                                  call(get(v32, 0), "=4Ihs");
                                };
                              }, r9);
                              t5 = get(r9, 0);
                              call(t5, "-vp-J", r10, t4);
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });
    set(r1, "3CfVp", function f309() {
      let r2, r3, r4, t1, s0, t2, r0, r5, r6, r7, r8, r9;
      r2 = "";
      set(this, "23ri)(", 0);
      set(this, "=yTeD", 0);
      r3 = 0;
      r4 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r3) < amount(r4)) {
        turn();
        r0 = r3;
        r3 = +amount(r0) + 1;
        r5 = r0;
        r6 = 0;
        r7 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r6) < amount(r7)) {
          turn();
          r0 = r6;
          r6 = +amount(r0) + 1;
          r8 = r0;
          r9 = get(get(get(this, ";AH0"), r5), r8);
          if (r9 != null) {
            if (amount(get(r9, "}[R4,(")) > 0) {
              if (!get(r9, "+shw_")) {
                if (!get(r9, " 1BD")) {
                  if (!get(r9, "0W=5i")) {
                    if (call(this, "1STk0", r9)) {
                      if (get(read(clip, "=(,aA"), "37svr") == get(read(clip, "3xFoF("), ",B]dM")) {
                        set(this, "23ri)(", add(get(this, "23ri)("), get(r9, "}[R4,(")));
                      } else if (get(read(clip, "=(,aA"), "37svr") == get(read(clip, "3xFoF("), "[]zS")) {
                        set(this, "23ri)(", +amount(get(this, "23ri)(")) + 1);
                      }
                    } else if (get(read(clip, "=(,aA"), "37svr") == get(read(clip, "3xFoF("), ",B]dM")) {
                      set(this, "=yTeD", add(get(this, "=yTeD"), get(r9, "}[R4,(")));
                    } else if (get(read(clip, "=(,aA"), "37svr") == get(read(clip, "3xFoF("), "[]zS")) {
                      set(this, "=yTeD", +amount(get(this, "=yTeD")) + 1);
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (get(read(clip, "=(,aA"), "37svr") == get(read(clip, "3xFoF("), ",B]dM")) {
        t2 = get(this, "23ri)(") != null;
        s0 = t2;
        if (t2) {
          s0 = get(this, "=yTeD") != null;
        }
        if (s0) {
          r2 = toText(r2) + ("<div class=\"score0\">" + toText(get(this, "23ri)(")) + " unités</div>");
          r2 = toText(r2) + ("<div class=\"score1\">" + toText(get(this, "=yTeD")) + " unités</div>");
        }
      } else if (get(read(clip, "=(,aA"), "37svr") == get(read(clip, "3xFoF("), "[]zS")) {
        t1 = get(this, "23ri)(") != null;
        s0 = t1;
        if (t1) {
          s0 = get(this, "=yTeD") != null;
        }
        if (s0) {
          r2 = toText(r2) + ("<div class=\"score0\">" + toText(get(this, "23ri)(")) + " zones</div>");
          r2 = toText(r2) + ("<div class=\"score1\">" + toText(get(this, "=yTeD")) + " zones</div>");
        }
      }
      call(read(clip, "}-VbH"), "+*[ W", r2);
    });
    set(r1, "4[K{k", function f310(r2) {
      call(get(this, "*HfMs"), "removeMovieClip");
      call(get(this, ")zyDn"), " tq5)");
      call(read(clip, "}-VbH"), "4[K{k", r2);
    });
    set(r1, "849It", null);
    set(r1, "9-0n;", null);
    set(r1, "*Q*e*", function f311(r2, r3, r4) {
      let v36_0, v37_K, t1, s0, r5, r6, r0, r7, r8, r9, t2;
      t1 = get(this, ";P+jG(");
      s0 = t1;
      if (t1) {
        s0 = r2 != get(get(read(clip, "9rtK-("), "65eqN"), 1);
      }
      if (s0) {
        v36_0 = null;
        r5 = 0;
        r6 = get(get(this, "*S4y5"), "length");
        while (amount(r5) < amount(r6)) {
          turn();
          r0 = r5;
          r5 = +amount(r0) + 1;
          r7 = r0;
          r8 = get(get(this, "*S4y5"), r7);
          r9 = get(get(get(this, ";AH0"), get(r8, "_propfixed0")), get(r8, "_propfixed1"));
          if (r9 != null) {
            if (!(amount(get(r9, "}[R4,(")) > 0)) {
              if (!get(r9, " 1BD")) {
                if (!get(r9, "0W=5i")) {
                  t2 = get(r9, "_propfixed0") == get(r4, "_propfixed0");
                  s0 = t2;
                  if (t2) {
                    s0 = get(r9, "_propfixed1") == get(r4, "_propfixed1");
                  }
                  if (!s0) {
                    set(r9, "}[R4,(", get(r8, "7"));
                    v36_0 = r9;
                    call(get(this, "*S4y5"), "splice", r7, 1);
                    break;
                  }
                }
              }
            }
          }
        }
        if (v36_0 != null) {
          if (!(amount(get(v36_0, "}[R4,(")) > 0)) {
            set(v36_0, "}[R4,(", 1);
          }
          call(v36_0, "0GqmJ(");
          call(v36_0, "8[I17", function f312() {
            call(v36_0, "=4Ihs");
          }, false);
          if (get(v36_0, "+YFB")) {
            call(v36_0, ")aI76(");
            if (amount(get(v36_0, "}[R4,(")) > 0) {
              v37_K = this;
              call(v36_0, "8[I17", function f314() {
                call(v37_K, ",+cN0(", v36_0, 0 - amount(get(read(clip, "=(,aA"), "38;mB")));
                if (amount(get(v36_0, "}[R4,(")) < amount(get(read(clip, "=(,aA"), "38;mB"))) {
                  call(v36_0, "{L 35");
                } else {
                  call(v36_0, "4PUH1", amount(get(v36_0, "}[R4,(")) - amount(get(read(clip, "=(,aA"), "38;mB")));
                  call(v36_0, "=4Ihs");
                }
              });
            } else {
              v37_K = this;
              call(v36_0, "8[I17", function f313() {
                call(v37_K, ",+cN0(", v36_0, 0 - amount(get(v36_0, "}[R4,(")));
                call(v36_0, "{L 35");
                call(v36_0, "=4Ihs");
              });
            }
          } else {
            call(this, ")zftr", v36_0);
          }
        }
      }
      call(this, "3CfVp");
      call(this, "994N=(");
      call(this, "]H-U-(", r2, r3);
    });
    set(r1, "*S4y5", null);
    set(r1, "{9S8O", null);
    r0 = function f315(r2) {
      set(get(this, "}J"), "2VhU6", null);
      set(this, "+-(0", r2);
    };
    write(clip, ") [W9(", r0);
    set(r0, "__name__", [") [W9("]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f316() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "}ZF-m", function f317(r2) {
      let r3, r4, r5, s0;
      if (amount(r2) < 100) {
        r3 = r2;
        r4 = get(get(read(clip, "}]zS"), "*A368("), r3);
        r5 = get(get(read(clip, "}]zS"), "1T;*8("), r3);
      } else {
        r3 = amount(r2) - 100;
        r4 = get(get(read(clip, "}]zS"), "2(6(R"), r3);
        r5 = get(get(read(clip, "}]zS"), "7BBtQ"), r3);
      }
      if (get(this, "}J") == null) {
        set(this, "}J", call(get(get(this, "+-(0"), "32"), "*=_p_", "helpTip", get(read(clip, "=(,aA"), ",KBLC")));
        set(get(this, "}J"), "_y", -60);
      }
      if (amount(r2) < 100) {
        s0 = 1;
      } else {
        s0 = 2;
      }
      call(get(this, "}J"), "gotoAndStop", s0);
      call(get(get(this, "}J"), "smc"), "gotoAndStop", get(get(this, "}J"), "_currentframe"));
      set(get(this, "}J"), "2VhU6", null);
      set(get(get(this, "}J"), "3_DN9"), "text", r4);
      set(get(get(this, "}J"), "8sKD9"), "text", r5);
      if (amount(r2) < 100) {
        set(get(get(this, "}J"), "8T47D("), "_visible", true);
        call(get(get(this, "}J"), "8T47D("), "gotoAndStop", add(r3, 1));
      } else {
        set(get(get(this, "}J"), "8T47D("), "_visible", false);
      }
      set(get(get(this, "}J"), "8sKD9"), "_y", 38 - amount(call(read(clip, "3Wt"), "9n6", amount(get(get(get(this, "}J"), "8sKD9"), "textHeight")) * 0.5)));
    });
    set(r1, "+-(0", null);
    set(r1, "1]51", function f318() {
      set(get(this, "}J"), "2VhU6", 5);
    });
    set(r1, "}J", null);
    set(r1, "87vE7(", function f319() {
      let t1, t2, r0, t3;
      if (get(this, "}J") != null) {
        if (get(get(this, "}J"), "2VhU6") != null) {
          t2 = get(this, "}J");
          r0 = get(t2, "2VhU6");
          set(t2, "2VhU6", +amount(r0) - 1);
          if (amount(r0) < 0) {
            t3 = get(this, "}J");
            set(t3, "_y", add(get(t3, "_y"), amount(get(get(this, "}J"), "_y")) - 1));
            if (amount(get(get(this, "}J"), "_y")) < -60) {
              call(get(this, "}J"), "removeMovieClip");
              set(this, "}J", null);
            }
          }
        } else {
          t1 = get(this, "}J");
          set(t1, "_y", amount(get(t1, "_y")) * 0.5);
        }
        set(get(this, "}J"), "_y", call(read(clip, "3Wt"), "9n6", get(get(this, "}J"), "_y")));
      }
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f320() {
    };
    write(clip, "4+=I", r0);
    set(r0, "__name__", ["4+=I"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", null);
    set(r1, "(bVvn", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", null);
    r0 = function f321(r2, r3) {
      let r4, s0, s2;
      set(this, "+-(0", r2);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "mcTurn", get(read(clip, "=(,aA"), ",KBLC")));
      set(get(this, "}J"), "_x", call(read(clip, "Math"), "floor", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5));
      set(get(this, "}J"), "_y", get(get(this, "}J"), "_x"));
      set(get(this, "}J"), "_xscale", 120);
      set(get(this, "}J"), "_yscale", 120);
      set(get(this, "}J"), "filters", [create(get(get(read(clip, "[8X6+"), "3[4k{"), "GlowFilter"), 0, 0.4, 40, 40, 2)]);
      if (amount(r3) > amount(get(r2, "{9S8O"))) {
        r4 = amount(r3) - amount(get(r2, "{9S8O"));
        s0 = get(get(this, "}J"), "}3sU6");
        if (amount(r4) > 1) {
          s2 = get(get(read(clip, "}]zS"), "9iisG("), 1);
        } else {
          s2 = get(get(read(clip, "}]zS"), "9iisG("), 0);
        }
        set(s0, "text", s2);
        s0 = get(get(this, "}J"), "(VKB");
        if (amount(r4) < 10) {
          s2 = "";
        } else {
          s2 = call(read(clip, "3Wt"), "+_PpF", r4);
        }
        set(s0, "text", s2);
        s0 = get(get(this, "}J"), "[=adl");
        if (amount(r4) < 10) {
          s2 = call(read(clip, "3Wt"), "+_PpF", r4);
        } else {
          s2 = "";
        }
        set(s0, "text", s2);
      } else {
        set(get(get(this, "}J"), "}3sU6"), "text", get(get(read(clip, "}]zS"), "9iisG("), 2));
        set(get(get(this, "}J"), "(VKB"), "text", call(read(clip, "3Wt"), "+_PpF", 60 - (amount(get(r2, "{9S8O")) - amount(r3))));
        set(get(get(this, "}J"), "[=adl"), "text", "");
      }
      set(get(get(this, "}J"), "5b6*"), "text", "");
      set(get(this, "}J"), "7x+", 0);
      set(get(this, "}J"), "_visible", false);
    };
    write(clip, "6F F9", r0);
    set(r0, "__name__", ["6F F9"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f322() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "(bVvn", null);
    set(r1, "+-(0", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f323() {
      let r2, t1, s0, r3, r4;
      set(get(this, "}J"), "_visible", true);
      r2 = 20;
      t1 = get(this, "}J");
      set(t1, "7x+", add(get(t1, "7x+"), 0.15 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      if (amount(get(get(this, "}J"), "7x+")) < amount(get(read(clip, "Math"), "PI")) * 0.5) {
        s0 = amount(r2) - amount(r2) * amount(call(read(clip, "Math"), "sin", get(get(this, "}J"), "7x+")));
      } else {
        s0 = 0;
      }
      r3 = s0;
      set(get(this, "}J"), "_xscale", add(100, r3));
      set(get(this, "}J"), "_yscale", get(get(this, "}J"), "_xscale"));
      if (!(amount(get(get(this, "}J"), "7x+")) < 1.5 * amount(get(read(clip, "Math"), "PI")))) {
        r4 = amount(call(read(clip, "Math"), "sin", amount(get(get(this, "}J"), "7x+")) - 1.5 * amount(get(read(clip, "Math"), "PI")))) * 15;
        set(get(this, "}J"), "filters", [create(get(get(read(clip, "[8X6+"), "3[4k{"), "BlurFilter"), r4, amount(r4) * 1.2, 1)]);
        set(get(this, "}J"), "_alpha", amount(call(read(clip, "Math"), "cos", amount(get(get(this, "}J"), "7x+")) - 1.5 * amount(get(read(clip, "Math"), "PI")))) * 100);
      }
      return !(amount(get(get(this, "}J"), "7x+")) < 2.2 * amount(get(read(clip, "Math"), "PI")));
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f324(r2) {
      set(this, "+-(0", r2);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "mcGradient", get(read(clip, "=(,aA"), ";i1=H")));
      set(get(this, "}J"), "_x", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(this, "}J"), "_y", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(this, "}J"), "_alpha", 0);
      set(get(this, "}J"), "7x+", 0);
      call(get(this, "}J"), "gotoAndPlay", 1);
    };
    write(clip, "0qYK2", r0);
    set(r0, "__name__", ["0qYK2"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f325() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "(bVvn", null);
    set(r1, "+-(0", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f326() {
      let t1;
      t1 = get(this, "}J");
      set(t1, "7x+", add(get(t1, "7x+"), 0.06 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      set(get(this, "}J"), "_alpha", amount(call(read(clip, "Math"), "sin", get(get(this, "}J"), "7x+"))) * 70);
      return !(amount(get(get(this, "}J"), "7x+")) < amount(get(read(clip, "Math"), "PI")) * 2);
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f327(r2) {
      set(this, "+-(0", r2);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "oppTurn", get(read(clip, "=(,aA"), ",KBLC")));
      set(get(this, "}J"), "_x", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(this, "}J"), "_y", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(get(this, "}J"), "+Da3+"), "text", "");
      set(this, "7x+", 0);
      set(get(this, "}J"), "_alpha", 0);
    };
    write(clip, "5_9Fo", r0);
    set(r0, "__name__", ["5_9Fo"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f328() {
    });
    set(r1, "7x+", null);
    set(r1, "3m]un", null);
    set(r1, "(bVvn", null);
    set(r1, "+-(0", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f329() {
      if (get(this, "3m]un")) {
        call(this, "-bB=");
        if (!(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")) * 0.5)) {
          call(get(this, "}J"), "stop");
          set(get(this, "}J"), "_alpha", 100);
          set(get(this, "}J"), "filters", create(read(clip, "Array")));
          set(this, "7x+", 0);
          return true;
        }
      } else {
        call(this, "+gE56(");
        if (!(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")) * 0.5)) {
          call(get(this, "}J"), "stop");
          set(get(this, "}J"), "_alpha", 0);
          set(get(this, "}J"), "filters", create(read(clip, "Array")));
          set(this, "7x+", 0);
          return true;
        }
      }
      return false;
    });
    set(r1, "-bB=", function f330() {
      let r2;
      set(this, "7x+", add(get(this, "7x+"), 0.05));
      r2 = amount(call(read(clip, "Math"), "cos", get(this, "7x+"))) * 20;
      set(get(this, "}J"), "filters", [create(get(get(read(clip, "[8X6+"), "3[4k{"), "BlurFilter"), r2, r2, 1)]);
      set(get(this, "}J"), "_alpha", 100 * amount(call(read(clip, "Math"), "sin", get(this, "7x+"))));
    });
    set(r1, "2)}s]", function f331() {
      call(get(this, "}J"), "gotoAndPlay", 1);
      set(this, "3m]un", true);
      set(this, "7x+", 0);
      set(get(this, "}J"), "_alpha", 0);
    });
    set(r1, "*CChT", function f332() {
      call(get(this, "}J"), "gotoAndPlay", 1);
      set(this, "3m]un", false);
      set(this, "7x+", 0);
      set(get(this, "}J"), "_alpha", 100);
    });
    set(r1, "+gE56(", function f333() {
      let r2;
      set(this, "7x+", add(get(this, "7x+"), 0.1));
      r2 = amount(call(read(clip, "Math"), "sin", get(this, "7x+"))) * 10;
      set(get(this, "}J"), "filters", [create(get(get(read(clip, "[8X6+"), "3[4k{"), "BlurFilter"), r2, r2, 1)]);
      set(get(this, "}J"), "_alpha", 100 * amount(call(read(clip, "Math"), "cos", get(this, "7x+"))));
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f334(r2, r3) {
      set(this, "+-(0", r2);
      set(this, " IWA+", 0);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "optionAnim", get(read(clip, "=(,aA"), ",KBLC")));
      set(get(this, "}J"), "_x", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(this, "}J"), "_y", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(this, "}J"), "_visible", false);
      call(get(get(this, "}J"), "(u*2"), "gotoAndStop", add(r3, 1));
      set(get(get(get(this, "}J"), ",D 7"), "+Da3+"), "text", get(get(read(clip, "}]zS"), "*A368("), r3));
      set(this, "7x+", 0);
    };
    write(clip, "6Mt+H(", r0);
    set(r0, "__name__", ["6Mt+H("]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f335() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "7x+", null);
    set(r1, "(bVvn", null);
    set(r1, " IWA+", null);
    set(r1, "+-(0", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f336() {
      if (!get(get(this, "}J"), "_visible")) {
        set(get(this, "}J"), "_visible", true);
      }
      set(this, "7x+", add(get(this, "7x+"), 0.05 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      set(this, " IWA+", add(get(this, " IWA+"), get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
      while (!(amount(get(this, " IWA+")) < 1)) {
        turn();
        call(get(this, "}J"), "nextFrame");
        set(this, " IWA+", +amount(get(this, " IWA+")) - 1);
      }
      if (!(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")) * 0.5)) {
        set(get(this, "}J"), "_alpha", amount(call(read(clip, "Math"), "cos", amount(get(this, "7x+")) - amount(get(read(clip, "Math"), "PI")) * 0.5)) * 100);
      }
      return !(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")));
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f337(r2) {
      set(this, "8q0", false);
      set(this, "+-(0", r2);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "anim_midnight", get(read(clip, "=(,aA"), "=]uE2")));
      set(get(this, "}J"), "_x", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(this, "}J"), "_y", amount(get(read(clip, "=(,aA"), "[MqDO")) * 0.5);
      set(get(get(this, "}J"), "+6Yu5"), "text", get(get(read(clip, "}]zS"), ";7LJV"), 0));
      set(get(get(this, "}J"), "}3sU6"), "text", get(get(read(clip, "}]zS"), ";7LJV"), 4));
      set(get(this, "}J"), "_alpha", 0);
      set(this, "63LpN", false);
      set(this, "7x+", 0);
    };
    write(clip, ");t{K", r0);
    set(r0, "__name__", [");t{K"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f338() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "7x+", null);
    set(r1, "8q0", null);
    set(r1, "63LpN", null);
    set(r1, "(bVvn", null);
    set(r1, "+-(0", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "[;4B0(", null);
    set(r1, "play", function f339() {
      let t1, s0;
      if (!(amount(get(this, "7x+")) > amount(get(read(clip, "Math"), "PI")) * 0.5)) {
        set(get(this, "}J"), "_alpha", amount(call(read(clip, "Math"), "sin", get(this, "7x+"))) * 100);
      }
      t1 = !(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")) * 0.3);
      s0 = t1;
      if (t1) {
        s0 = !get(this, "63LpN");
      }
      if (s0) {
        set(this, "63LpN", true);
        call(get(this, "+-(0"), "4fYp5", 2, 0.05);
      }
      if (!(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")) * 1.5)) {
        set(get(this, "}J"), "_alpha", amount(call(read(clip, "Math"), "sin", amount(get(this, "7x+")) - amount(get(read(clip, "Math"), "PI")))) * 100);
      }
      set(this, "7x+", add(get(this, "7x+"), 0.085 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      return !(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")) * 2);
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f340(r2) {
      set(this, "8q0", false);
      set(this, "+-(0", r2);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "invasion", get(read(clip, "=(,aA"), ",KBLC")));
      set(get(this, "}J"), "_y", 150);
      set(get(this, "}J"), "_x", 150);
      set(get(get(this, "}J"), "5P6"), "_alpha", 0);
      set(get(this, "}J"), "useHandCursor", false);
      set(get(this, "}J"), "-11,d", 40);
      set(get(this, "}J"), "=kIA", 0);
      set(get(get(this, "}J"), ",D 7"), "selectable", false);
    };
    write(clip, "9ftR,(", r0);
    set(r0, "__name__", ["9ftR,("]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f341() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "8q0", null);
    set(r1, "(bVvn", null);
    set(r1, "+-(0", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f342() {
      let t1, t2, r0, t3;
      if (get(this, "8q0")) {
        if (!(amount(get(get(this, "}J"), "=kIA")) < amount(call(read(clip, "3Wt"), "9n6", amount(get(get(this, "}J"), "-11,d")) / 2)))) {
          t3 = get(this, "}J");
          set(t3, "_alpha", amount(get(t3, "_alpha")) - 5);
        }
      } else {
        set(get(this, "}J"), "_xscale", 100 + amount(get(get(this, "}J"), "=kIA")) * 4);
        set(get(this, "}J"), "_yscale", 100 + amount(get(get(this, "}J"), "=kIA")) * 4);
        set(get(get(this, "}J"), "5P6"), "_xscale", 100);
        set(get(get(this, "}J"), "5P6"), "_yscale", 100);
        t1 = get(get(this, "}J"), "5P6");
        set(t1, "_alpha", add(get(t1, "_alpha"), 2));
      }
      t2 = get(this, "}J");
      r0 = get(t2, "=kIA");
      set(t2, "=kIA", +amount(r0) + 1);
      if (!(amount(r0) < amount(get(get(this, "}J"), "-11,d")))) {
        if (get(this, "8q0")) {
          return true;
        } else {
          set(get(this, "}J"), "=kIA", 0);
          set(this, "8q0", true);
        }
      }
      return false;
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f343(r2, r3, r4) {
      let s0, s2;
      if (r4 == null) {
        r4 = true;
      }
      set(this, "+-(0", r2);
      set(this, "]L(V*", r4);
      set(this, "}J", call(get(r2, "32"), "*=_p_", "cellAnim", get(read(clip, "=(,aA"), ",KBLC")));
      set(get(this, "}J"), "_x", get(r3, "_x"));
      set(get(this, "}J"), "_y", get(r3, "_y"));
      set(get(this, "}J"), "_xscale", get(r3, "_xscale"));
      set(get(this, "}J"), "_yscale", get(r3, "_yscale"));
      s0 = get(this, "}J");
      if (r4) {
        s2 = 0;
      } else {
        s2 = 100;
      }
      set(s0, "_alpha", s2);
      set(get(this, "}J"), "_visible", false);
    };
    write(clip, "5dGOj", r0);
    set(r0, "__name__", ["5dGOj"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, " tq5)", function f344() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
    });
    set(r1, "]L(V*", null);
    set(r1, "(bVvn", null);
    set(r1, "+-(0", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f345() {
      let t1, s0, t2;
      if (!get(get(this, "}J"), "_visible")) {
        set(get(this, "}J"), "_visible", true);
      }
      if (get(this, "]L(V*")) {
        t2 = get(this, "}J");
        set(t2, "_alpha", add(get(t2, "_alpha"), 5 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      } else {
        t1 = get(this, "}J");
        set(t1, "_alpha", amount(get(t1, "_alpha")) - 5 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
      }
      if (get(this, "]L(V*")) {
        s0 = !(amount(get(get(this, "}J"), "_alpha")) < 100);
      } else {
        s0 = !(amount(get(get(this, "}J"), "_alpha")) > 0);
      }
      return s0;
    });
    set(r1, "_propfixed0", null);
    set(r1, "_propfixed1", null);
    r0 = function f346(r2, r3, r4, r5) {
      set(this, "]P0*", r3);
      set(this, "+-(0", r2);
      set(this, " IWA+", 0);
      set(this, "+}B(", get(get(r3, "}J"), "+[ovK("));
      set(get(get(r3, "}J"), "[+5"), "_visible", true);
      set(get(this, "+}B("), "_visible", false);
      call(get(this, "+}B("), "gotoAndStop", 1);
      call(get(get(this, "+}B("), " XH-"), "gotoAndStop", r4);
      call(get(get(this, "+}B("), " ["), "gotoAndStop", r5);
    };
    write(clip, "]7=aG(", r0);
    set(r0, "__name__", ["]7=aG("]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "+}B(", null);
    set(r1, "]P0*", null);
    set(r1, " tq5)", function f347() {
      call(get(this, "+}B("), "stop");
      set(get(get(get(this, "]P0*"), "}J"), "[+5"), "_visible", true);
      set(get(this, "+}B("), "_visible", false);
    });
    set(r1, "(bVvn", null);
    set(r1, " IWA+", null);
    set(r1, "+-(0", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f348() {
      set(this, " IWA+", add(get(this, " IWA+"), get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
      set(get(get(get(this, "]P0*"), "}J"), "[+5"), "_visible", false);
      set(get(this, "+}B("), "_visible", true);
      while (!(amount(get(this, " IWA+")) < 1)) {
        turn();
        call(get(this, "+}B("), "nextFrame");
        set(this, " IWA+", +amount(get(this, " IWA+")) - 1);
      }
      return !(amount(get(get(this, "+}B("), "_currentframe")) < amount(get(get(this, "+}B("), "_totalframes")));
    });
    r0 = function f349(r2, r3, r4) {
      return undefined;
    };
    write(clip, "[)QUB", r0);
    set(r0, "__name__", ["[)QUB"]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "6n1SM", function f350(r2) {
      let r3, t1;
      if (r2 == null) {
        r2 = 20;
      }
      r3 = call(get(this, "-iB="), "attachMovie", "fx_plasma_ball", "fx_" + toText(get(read(clip, "=(,aA"), "2Bh_")), get(read(clip, "=(,aA"), "2Bh_"));
      t1 = read(clip, "=(,aA");
      set(t1, "2Bh_", +amount(get(t1, "2Bh_")) + 1);
      set(r3, "_x", call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[MqDO")));
      set(r3, "_y", call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[MqDO")));
      set(r3, "_xscale", 120 * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
      set(r3, "_yscale", amount(add(call(read(clip, "3Wt"), "random", 90), r2)) * (amount(call(read(clip, "3Wt"), "random", 2)) * 2 - 1));
      set(r3, "_alpha", add(call(read(clip, "3Wt"), "random", 30), 20));
      if (call(read(clip, "3Wt"), "random", 2) == 0) {
        call(get(r3, "smc"), "gotoAndStop", 1);
      } else {
        call(get(r3, "smc"), "gotoAndStop", add(get(this, "(v+"), 1));
      }
      call(get(this, "[;4B0("), "7DDwp", r3);
      call(r3, "removeMovieClip");
    });
    set(r1, " tq5)", function f351() {
      call(get(this, "[;4B0("), "9T54");
      call(get(this, "-iB="), "removeMovieClip");
    });
    set(r1, "(v+", null);
    set(r1, "7x+", null);
    set(r1, "(bVvn", null);
    set(r1, "+-(0", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "[;4B0(", null);
    set(r1, "play", function f352() {
      let t1, s0;
      t1 = amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")) * 0.5;
      s0 = t1;
      if (t1) {
        s0 = call(read(clip, "3Wt"), "random", 5) == 0;
      }
      if (s0) {
        call(this, "6n1SM");
      }
      set(this, "7x+", add(get(this, "7x+"), 0.03 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"))));
      set(get(this, "-iB="), "_alpha", amount(call(read(clip, "Math"), "sin", get(this, "7x+"))) * 100);
      call(get(this, "[;4B0("), "87vE7(");
      return !(amount(get(this, "7x+")) < amount(get(read(clip, "Math"), "PI")));
    });
    set(r1, "-iB=", null);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
    set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
    set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
    write(clip, "__eval", function f353(r2) {
      return read(clip, r2);
    });
    set(read(clip, "[8X6+"), "Color", get(read(clip, "_global"), "Color"));
    set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
    set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
    set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
    set(read(clip, "[8X6+"), "Mouse", get(read(clip, "_global"), "Mouse"));
    call(get(read(clip, "[8X6+"), "Mouse"), "addListener", get(read(clip, "[8X6+"), "Mouse"));
    try {
      set(read(clip, "=(,aA"), "=2AUB", false);
      set(read(clip, "=(,aA"), "2Bh_", 0);
      set(read(clip, "=(,aA"), "[YyD-(", 5);
      set(read(clip, "=(,aA"), "2QF=}", 20);
      set(read(clip, "=(,aA"), "{HRP1", amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1);
      set(read(clip, "=(,aA"), " oHWK(", get(read(clip, " [V5{"), "{cCE*("));
      set(read(clip, "=(,aA"), "8]Lo;(", get(read(clip, "8MPjp"), "]CYzl"));
      set(read(clip, "=(,aA"), "37svr", get(read(clip, "3xFoF("), ",B]dM"));
      set(read(clip, "=(,aA"), "8(njZ", 5);
      set(read(clip, "=(,aA"), ";5-48(", 15);
      set(read(clip, "=(,aA"), "-m(Op", 25);
      set(read(clip, "=(,aA"), "[yyxY", 4);
      set(read(clip, "=(,aA"), "[MqDO", 300);
      set(read(clip, "=(,aA"), "5oMNO", 12);
      set(read(clip, "=(,aA"), "{6KbC", 6);
      set(read(clip, "=(,aA"), "4bqds", 40);
      set(read(clip, "=(,aA"), "9]v+a", 0);
      t52 = read(clip, "=(,aA");
      t53 = read(clip, "=(,aA");
      r0 = get(t53, "9]v+a");
      set(t53, "9]v+a", +amount(r0) + 1);
      set(t52, "4MvcB", r0);
      t54 = read(clip, "=(,aA");
      t55 = read(clip, "=(,aA");
      r0 = get(t55, "9]v+a");
      set(t55, "9]v+a", +amount(r0) + 1);
      set(t54, "]zmL", r0);
      t56 = read(clip, "=(,aA");
      t57 = read(clip, "=(,aA");
      r0 = get(t57, "9]v+a");
      set(t57, "9]v+a", +amount(r0) + 1);
      set(t56, "8j3F2", r0);
      t58 = read(clip, "=(,aA");
      t59 = read(clip, "=(,aA");
      r0 = get(t59, "9]v+a");
      set(t59, "9]v+a", +amount(r0) + 1);
      set(t58, "]m0u3", r0);
      t60 = read(clip, "=(,aA");
      t61 = read(clip, "=(,aA");
      r0 = get(t61, "9]v+a");
      set(t61, "9]v+a", +amount(r0) + 1);
      set(t60, ";i1=H", r0);
      t62 = read(clip, "=(,aA");
      t63 = read(clip, "=(,aA");
      r0 = get(t63, "9]v+a");
      set(t63, "9]v+a", +amount(r0) + 1);
      set(t62, "=SfXp", r0);
      t64 = read(clip, "=(,aA");
      t65 = read(clip, "=(,aA");
      r0 = get(t65, "9]v+a");
      set(t65, "9]v+a", +amount(r0) + 1);
      set(t64, ",KBLC", r0);
      t66 = read(clip, "=(,aA");
      t67 = read(clip, "=(,aA");
      r0 = get(t67, "9]v+a");
      set(t67, "9]v+a", +amount(r0) + 1);
      set(t66, "{kHX_", r0);
      t68 = read(clip, "=(,aA");
      t69 = read(clip, "=(,aA");
      r0 = get(t69, "9]v+a");
      set(t69, "9]v+a", +amount(r0) + 1);
      set(t68, "=]uE2", r0);
      set(read(clip, "=(,aA"), "{c;;4(", true);
      set(read(clip, "=(,aA"), "*d+MD(", 3);
      set(read(clip, "=(,aA"), ")B}hU", 6);
      set(read(clip, "=(,aA"), " yyYK(", false);
      set(read(clip, "=(,aA"), "=tMK*(", 5);
      set(read(clip, "=(,aA"), "2+ks9(", 3);
      set(read(clip, "=(,aA"), "25hZ(", 23);
      set(read(clip, "=(,aA"), " oN5h", 0);
      set(read(clip, "=(,aA"), "9hqeE", 0);
      set(read(clip, "=(,aA"), "{VBF+(", 0);
      set(read(clip, "=(,aA"), "]VBF+(", 0);
      set(read(clip, "=(,aA"), "1lxN3", 20);
      set(read(clip, "=(,aA"), "+Ropu", 9);
      set(read(clip, "=(,aA"), "38;mB", 2);
      set(read(clip, "=(,aA"), "}A)SZ", 3240398);
      set(read(clip, "=(,aA"), "{A)SZ", 11465739);
      set(read(clip, "=(,aA"), "6Z_vR", [1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 7, 7]);
      set(read(clip, "=(,aA"), "*JerT", [{ "_propfixed0": -1, "_propfixed1": 0 }, { "_propfixed0": 1, "_propfixed1": 0 }, { "_propfixed0": 0, "_propfixed1": -1 }, { "_propfixed0": 1, "_propfixed1": -1 }, { "_propfixed0": 0, "_propfixed1": 1 }, { "_propfixed0": 1, "_propfixed1": 1 }]);
      set(read(clip, "=(,aA"), "+JerT", [{ "_propfixed0": -1, "_propfixed1": 0 }, { "_propfixed0": 1, "_propfixed1": 0 }, { "_propfixed0": -1, "_propfixed1": -1 }, { "_propfixed0": 0, "_propfixed1": -1 }, { "_propfixed0": -1, "_propfixed1": 1 }, { "_propfixed0": 0, "_propfixed1": 1 }]);
      set(read(clip, "=(,aA"), "-7ftN", [get(read(clip, "9rtK-("), "(hb"), get(read(clip, "9rtK-("), "(hb"), get(read(clip, "9rtK-("), "(hb"), get(read(clip, "9rtK-("), "7GcS;"), get(read(clip, "9rtK-("), "7GcS;"), get(read(clip, "9rtK-("), "{CoR9"), get(read(clip, "9rtK-("), "83xqo"), get(read(clip, "9rtK-("), "83xqo"), get(read(clip, "9rtK-("), "83xqo"), get(read(clip, "9rtK-("), "65eqN"), get(read(clip, "9rtK-("), "9nW"), get(read(clip, "9rtK-("), "9nW"), get(read(clip, "9rtK-("), "77Y"), get(read(clip, "9rtK-("), "77Y"), get(read(clip, "9rtK-("), "4aC]"), get(read(clip, "9rtK-("), "4aC]")]);
      set(read(clip, "=(,aA"), "-c]ty", [get(read(clip, "9rtK-("), "{CoR9"), get(read(clip, "9rtK-("), "7h)iI(")]);
      set(read(clip, "}]zS"), "2+s]", " Tour ");
      set(read(clip, "}]zS"), "=jQYZ", " A vous de jouer ! ");
      set(read(clip, "}]zS"), ";7LJV", ["Citoyens, prudence...", "Tour des Bannis", "Tour des citoyens", "Tour de votre adversaire...", "Les hordes arrivent !"]);
      set(read(clip, "}]zS"), "2(6(R", ["Portes", "Mode Territoires", "Mode Pouvoir", "Groupe en cours", "Zone Vierge", "Zone Ennemie", "Zone Terrifiante", "Portes"]);
      set(read(clip, "}]zS"), "7BBtQ", ["Les portes doivent être fermées avant le nombre de tours indiqués, sinon...", "Vous devez conquérir le plus de zones possibles.", "Vous devez avoir le plus grand nombre d'unités en ville.", "Le premier chiffre indique la taille du groupe à poser à ce tour. Le second est votre coup suivant.", "Déposez votre groupe dans cette zone pour la conquérir.", "Cette zone appartient à votre ennemi.... Pour l'instant...", "Cette zone est détenue par des zombies.... Pour l'instant...", "Les portes sont fermées, les zombies ne peuvent plus entrer en ville."]);
      set(read(clip, "}]zS"), "*A368(", ["Barricades", "Pistolet rouillé", "Mitrailleuse", "Armageddon !", "Appel à l'aide", "Ration d'eau", "Petite pendaison", "Gros chat mignon", "Bouclier Rouge", "Piège vicieux"]);
      set(read(clip, "}]zS"), "1T;*8(", ["Empêche toute invasion de la zone jusqu'à votre prochain tour.", "Élimine 1 unité du groupe de citoyens ciblé.", "Crible de 9 balles le groupe ciblé. Attention aux balles perdues...", "Pulvérise la zone ciblée et endommage toutes les zones alentours.", "Rajoute une unité au groupe de citoyens ciblé.", "Permet de jouer 2 fois dans ce tour.", "Fait pendre votre groupe à poser actuel et en récupère un autre.", "Vraiment pas gentil, il peut massacrer entre 2 et 4 unités du groupe ciblé.", "Protège la zone contre l'adversaire et les zombies jusqu'à la fin de la partie.", "Piège la zone : si l'adversaire essaie de prendre la zone il perd tout son groupe."]);
      set(read(clip, "}]zS"), "9iisG(", ["Minuit et      minute", "Minuit et      minutes", "     23h et      minutes", "   Minuit !!"]);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), "(,JNq", false);
      set(get(get(read(clip, "9K"), "53kZ-("), "-wDX["), " ]55", create(read(clip, "Array")));
      set(read(clip, "5_9Fo"), "=Iie", 5);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];
