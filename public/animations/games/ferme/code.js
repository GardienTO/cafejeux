// Généré depuis ferme.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, call, callValue, caught, create, get, getProperty, implement, namesOf, random, read, removeSprite, set, toText, turn, write,
}) => [
  // sprite 6, frame 1
  function (clip) {
    write(clip, "6h", -300);
    write(clip, "2q(", 0);
    write(clip, "; O", 1);
    set(read(clip, " 2"), "_alpha", 0);
  },
  // sprite 6, frame 2
  function (clip) {
    set(read(clip, " 2"), "_x", add(get(read(clip, " 2"), "_x"), read(clip, "; O")));
    set(read(clip, " 2"), "_alpha", read(clip, "2q("));
    if (amount(read(clip, "2q(")) < 100) {
      write(clip, "2q(", add(read(clip, "2q("), 8));
      if (amount(read(clip, "2q(")) > 100) {
        write(clip, "2q(", 100);
      }
    }
    if (!(amount(get(read(clip, " 2"), "_x")) < 300)) {
      set(read(clip, " 2"), "_x", read(clip, "6h"));
    }
  },
  // sprite 6, frame 3
  function (clip) {
    clip.gotoAndStop(2);
    clip.play();
  },
  // sprite 43, frame 16
  function (clip) {
    clip.stop();
  },
  // sprite 46, frame 66
  function (clip) {
    clip.stop();
  },
  // sprite 50, frame 56
  function (clip) {
    clip.gotoAndStop(1);
    clip.play();
  },
  // sprite 62, frame 37
  function (clip) {
    removeSprite(clip, "");
  },
  // sprite 98, frame 15
  function (clip) {
    clip.gotoAndStop(1);
    clip.play();
  },
  // sprite 103, frame 12
  function (clip) {
    clip.stop();
  },
  // sprite 108, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 116, frame 2
  function (clip) {
    write(clip, "5t 9)", random(100) + 100);
  },
  // sprite 116, frame 3
  function (clip) {
    if (read(clip, "5t 9)") != 150) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 2));
    }
  },
  // sprite 116, frame 20
  function (clip) {
    write(clip, "5t 9)", random(100) + 100);
  },
  // sprite 116, frame 21
  function (clip) {
    if (read(clip, "5t 9)") != 150) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 2));
    }
  },
  // sprite 119, frame 3
  function (clip) {
    write(clip, "5t 9)", random(100) + 100);
  },
  // sprite 119, frame 4
  function (clip) {
    if (read(clip, "5t 9)") != 150) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 2));
    }
  },
  // sprite 126, frame 1
  function (clip) {
  },
  // sprite 126, frame 29
  function (clip) {
    write(clip, "5t 9)", random(100) + 100);
  },
  // sprite 126, frame 30
  function (clip) {
    if (read(clip, "5t 9)") != 150) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 2));
    }
  },
  // sprite 126, frame 54
  function (clip) {
    write(clip, "5t 9)", random(100) + 100);
  },
  // sprite 126, frame 55
  function (clip) {
    if (read(clip, "5t 9)") != 150) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 2));
    }
  },
  // sprite 126, frame 81
  function (clip) {
    write(clip, "5t 9)", random(100) + 100);
  },
  // sprite 126, frame 82
  function (clip) {
    if (read(clip, "5t 9)") != 150) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 2));
    }
  },
  // sprite 126, frame 102
  function (clip) {
    write(clip, "5t 9)", random(100) + 100);
  },
  // sprite 126, frame 103
  function (clip) {
    if (read(clip, "5t 9)") != 150) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 2));
    }
  },
  // sprite 126, frame 106
  function (clip) {
    clip.gotoAndStop(2);
    clip.play();
  },
  // sprite 136, frame 1
  function (clip) {
    clip.stop();
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13;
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
    set(t7, "text", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "text");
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
    r0 = function f3() {
      set(this, "_propfixed2", "");
    };
    write(clip, "[vXe-", r0);
    set(r0, "__name__", ["[vXe-"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f4(r2) {
      set(this, "_propfixed2", add(get(this, "_propfixed2"), r2));
    });
    set(r1, "5b)fM", function f5(r2) {
      set(this, "_propfixed2", add(get(this, "_propfixed2"), call(read(clip, "String"), "fromCharCode", r2)));
    });
    set(r1, "]}gvR", function f6(r2, r3, r4) {
      set(this, "_propfixed2", add(get(this, "_propfixed2"), call(r2, "substr", r3, r4)));
    });
    set(r1, "_propfixed2", null);
    set(r1, "toString", function f7() {
      return get(this, "_propfixed2");
    });
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["Init", "UpdateCell"]);
    set(r0, "-5;Q", function f8(r2) {
      let t1;
      t1 = ["-5;Q", 0, r2];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    set(r0, ")62y)(", function f9(r2, r3, r4) {
      let t1;
      t1 = [")62y)(", 1, r2, r3, r4];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = function f10() {
    };
    write(clip, "=(,aA", r0);
    set(r0, "__name__", ["=(,aA"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    t10 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t10, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t11 = namesOf(r2);
    s0 = t11;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f11() {
    };
    write(clip, "(GEO", r0);
    set(r0, "__name__", ["(GEO"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "0", null);
    set(r0, "+4o6D(", function f12() {
      set(read(clip, "(GEO"), "0", create(read(clip, "Array")));
      call(read(clip, "(GEO"), "]bj0");
      call(read(clip, "(GEO"), "+YrpN");
      call(read(clip, "(GEO"), "9HmF,(");
      return get(read(clip, "(GEO"), "0");
    });
    set(r0, "[TS6F(", function f13(r2, r3) {
      let s0, r4, r5;
      s0 = r2 == 0;
      if (r2 == 0) {
        s0 = r3 == 0;
      }
      if (s0) {
        return 100;
      } else {
        r4 = 0;
        r5 = get(get(get(read(clip, "(GEO"), "0"), r2), r3);
        if (get(r5, "_propfixed2")) {
          r4 = +amount(r4) + 1;
        }
        if (get(r5, "_propfixed1")) {
          r4 = +amount(r4) + 1;
        }
        if (get(get(get(get(read(clip, "(GEO"), "0"), amount(r2) - 1), r3), "_propfixed1")) {
          r4 = +amount(r4) + 1;
        }
        if (get(get(get(get(read(clip, "(GEO"), "0"), r2), amount(r3) - 1), "_propfixed2")) {
          r4 = +amount(r4) + 1;
        }
        return r4;
      }
    });
    set(r0, "]bj0", function f14() {
      let r2, r3, r4, r5, r6, t1, s0, r7, r8, r9, r10, r11, r12, r13, r14, r15, r16, r17, r18, r19, r20, r21, r22, t2;
      r2 = add(get(read(clip, "=(,aA"), "[YyD-("), 1);
      r3 = create(read(clip, "Array"));
      r4 = 0;
      r5 = r2;
      while (amount(r4) < amount(r5)) {
        turn();
        r6 = r4;
        r4 = +amount(r4) + 1;
        set(get(read(clip, "(GEO"), "0"), r6, create(read(clip, "Array")));
        r7 = 0;
        r8 = r2;
        while (amount(r7) < amount(r8)) {
          turn();
          r9 = r7;
          r7 = +amount(r7) + 1;
          r10 = { "_propfixed0": false, "_propfixed1": false, "_propfixed2": false, "5": false, "_propfixed4": 0 };
          set(get(get(read(clip, "(GEO"), "0"), r6), r9, r10);
          call(r3, "push", { "((": r6, ")(": r9 });
        }
      }
      r4 = [[[0, 1], [1, 0]], [[1, 0], [0, 1]]];
      r5 = 0;
      r6 = 0;
      for (;;) {
        turn();
        t1 = amount(r5) < amount(get(read(clip, "=(,aA"), "{HRP1"));
        s0 = t1;
        if (t1) {
          t2 = r6;
          r6 = +amount(r6) + 1;
          s0 = amount(t2) < 500;
        }
        if (s0) {
          r7 = call(read(clip, "3Wt"), "random", get(r3, "length"));
          if (amount(get(r3, "length")) > 0) {
            r8 = get(r3, r7);
            r9 = get(r8, "((");
            r10 = get(r8, ")(");
            r11 = get(get(get(read(clip, "(GEO"), "0"), r9), r10);
            if (amount(call(read(clip, "(GEO"), "[TS6F(", r9, r10)) < 2) {
              r12 = [];
              r13 = call(read(clip, "3Wt"), "random", 2);
              if (r13 == 1) {
                if (!get(r11, "_propfixed1")) {
                  call(r12, "push", [1, 0]);
                }
                if (!get(r11, "_propfixed2")) {
                  call(r12, "push", [0, 1]);
                }
              } else {
                if (!get(r11, "_propfixed2")) {
                  call(r12, "push", [0, 1]);
                }
                if (!get(r11, "_propfixed1")) {
                  call(r12, "push", [1, 0]);
                }
              }
              r14 = null;
              r15 = call(r12, "iterator");
              while (call(r15, "1ll a")) {
                turn();
                r16 = call(r15, "7Y-7");
                r17 = add(r9, get(r16, 0));
                r18 = add(r10, get(r16, 1));
                r14 = get(get(get(read(clip, "(GEO"), "0"), r17), r18);
                if (amount(call(read(clip, "(GEO"), "[TS6F(", r17, r18)) < 2) {
                  r19 = r9 == 0;
                  r20 = r10 == 0;
                  r21 = get(r16, 0) == 1;
                  r22 = get(r16, 0) == 0;
                  s0 = r21;
                  if (r21) {
                    s0 = !r20;
                  }
                  if (s0) {
                    set(r11, "_propfixed1", true);
                    r5 = +amount(r5) + 1;
                    call(read(clip, "(GEO"), "6Kr1)", r9, r10, r3);
                    call(read(clip, "(GEO"), "6Kr1)", add(r9, 1), r10, r3);
                    break;
                  } else {
                    s0 = r22;
                    if (r22) {
                      s0 = !r19;
                    }
                    if (s0) {
                      set(r11, "_propfixed2", true);
                      r5 = +amount(r5) + 1;
                      call(read(clip, "(GEO"), "6Kr1)", r9, r10, r3);
                      call(read(clip, "(GEO"), "6Kr1)", r9, add(r10, 1), r3);
                      break;
                    }
                  }
                }
              }
            }
          } else {
            call(get(read(clip, " D(1"), "]{i"), "-[Ra6", "no more element", { "fileName": "Grid.hx", "lineNumber": 61, "className": "Grid", "methodName": "closeBorders" });
            return undefined;
          }
        } else {
          r7 = create(read(clip, "Array"));
          r8 = 0;
          r9 = get(read(clip, "=(,aA"), "[YyD-(");
          while (amount(r8) < amount(r9)) {
            turn();
            r10 = r8;
            r8 = +amount(r8) + 1;
            set(r7, r10, create(read(clip, "Array")));
            r11 = 0;
            r12 = get(read(clip, "=(,aA"), "[YyD-(");
            while (amount(r11) < amount(r12)) {
              turn();
              r13 = r11;
              r11 = +amount(r11) + 1;
              r14 = get(get(get(read(clip, "(GEO"), "0"), add(r10, 1)), add(r13, 1));
              if (r10 != 0) {
                if (r13 != 0) {
                  set(get(r7, r10), r13, r14);
                } else {
                  r15 = get(get(get(read(clip, "(GEO"), "0"), add(r10, 1)), 0);
                  if (get(r15, "_propfixed2")) {
                    set(r14, "_propfixed0", true);
                    set(get(r7, r10), r13, r14);
                  } else {
                    set(get(r7, r10), r13, r14);
                  }
                }
              } else {
                r15 = get(get(get(read(clip, "(GEO"), "0"), 0), add(r13, 1));
                if (get(r15, "_propfixed1")) {
                  set(r14, "5", true);
                  set(get(r7, r10), r13, r14);
                } else {
                  set(get(r7, r10), r13, r14);
                }
              }
            }
          }
          set(read(clip, "(GEO"), "0", []);
          set(read(clip, "(GEO"), "0", r7);
          return;
        }
      }
    });
    set(r0, "6Kr1)", function f15(r2, r3, r4) {
      let r5, r6, r7;
      r5 = get(get(get(read(clip, "(GEO"), "0"), r2), r3);
      r6 = call(read(clip, "(GEO"), "[TS6F(", r2, r3);
      if (!(amount(r6) < 2)) {
        r7 = call(read(clip, "(GEO"), "={ S-", r2, r3, r4);
        if (r7 != null) {
          call(r4, "splice", r7, 1);
          return;
        }
      }
    });
    set(r0, "={ S-", function f16(r2, r3, r4) {
      let r5, r6, r7, r8, t1, s0;
      r5 = 0;
      r6 = get(r4, "length");
      while (amount(r5) < amount(r6)) {
        turn();
        r7 = r5;
        r5 = +amount(r5) + 1;
        r8 = get(r4, r7);
        t1 = get(r8, "((") == r2;
        s0 = t1;
        if (t1) {
          s0 = get(r8, ")(") == r3;
        }
        if (s0) {
          return r7;
        }
      }
      return null;
    });
    set(r0, "9HmF,(", function f17() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      if (get(read(clip, "=(,aA"), "{c;;4(")) {
        r2 = call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[YyD-("));
        r3 = call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[YyD-("));
        r4 = get(get(get(read(clip, "(GEO"), "0"), r2), r3);
        set(r4, "_propfixed4", 5);
        r5 = add(3, call(read(clip, "3Wt"), "random", 4));
        r6 = 0;
        r7 = r5;
        while (amount(r6) < amount(r7)) {
          turn();
          r8 = r6;
          r6 = +amount(r6) + 1;
          r9 = call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[YyD-("));
          r10 = call(read(clip, "3Wt"), "random", get(read(clip, "=(,aA"), "[YyD-("));
          r11 = get(get(get(read(clip, "(GEO"), "0"), r9), r10);
          if (!(amount(get(r11, "_propfixed4")) > 0)) {
            set(r11, "_propfixed4", 2);
          }
        }
      } else {
        return undefined;
      }
    });
    set(r0, "+YrpN", function f18() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r4 = r2;
        r2 = +amount(r2) + 1;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r7 = r5;
          r5 = +amount(r5) + 1;
          r8 = get(get(get(read(clip, "(GEO"), "0"), r4), r7);
          r9 = get(get(get(read(clip, "(GEO"), "0"), amount(r4) - 1), r7);
          r10 = get(get(get(read(clip, "(GEO"), "0"), r4), amount(r7) - 1);
          if (get(r9, "_propfixed1")) {
            set(r8, "5", true);
          }
          if (get(r10, "_propfixed2")) {
            set(r8, "_propfixed0", true);
          }
          if (get(r8, "5")) {
            set(r9, "_propfixed1", true);
          }
          if (get(r8, "_propfixed0")) {
            set(r10, "_propfixed2", true);
          }
        }
      }
    });
    r0 = function f19(r2, r3, r4, r5, r6) {
      set(this, "} fcO", false);
      set(this, "_propfixed4", get(r5, "_propfixed4"));
      set(this, "((", r3);
      set(this, ")(", r4);
      set(this, "4rER-", false);
      set(this, "*PHg6(", false);
      set(this, "+-(0", r2);
      set(this, "1N-", r6);
      set(this, "4AF", r5);
      set(this, "-vFG", false);
      set(this, "4", { "((": call(read(clip, "3Wt"), "9n6", amount(get(read(clip, "=(,aA"), "4bqds")) / 2), ")(": call(read(clip, "3Wt"), "9n6", amount(get(read(clip, "=(,aA"), "4bqds")) / 2) });
      set(this, "}J", call(get(get(this, "+-(0"), "32"), "*=_p_", "square", get(read(clip, "=(,aA"), "5 fLh")));
      set(get(this, "}J"), "_xscale", get(get(this, "+-(0"), "5DZk5"));
      set(get(this, "}J"), "_yscale", get(get(this, "+-(0"), "5DZk5"));
      set(get(this, "}J"), "_x", call(this, ",aR;-"));
      set(get(this, "}J"), "_y", call(this, "8;cxI"));
      if (call(read(clip, "}-VbH"), "+4Z+[")) {
        set(get(this, "}J"), "onPress", callValue(read(clip, "]6=8H("), "onPress", this));
      }
      call(get(this, "}J"), "stop");
      set(this, ")mQw+", call(get(get(this, "+-(0"), "32"), "*=_p_", "grass", get(read(clip, "=(,aA"), "8gjh4")));
      set(get(this, ")mQw+"), "_xscale", get(get(this, "+-(0"), "5DZk5"));
      set(get(this, ")mQw+"), "_yscale", get(get(this, "+-(0"), "5DZk5"));
      set(get(this, ")mQw+"), "_x", call(this, ",aR;-"));
      set(get(this, ")mQw+"), "_y", call(this, "8;cxI"));
      call(get(get(this, ")mQw+"), "smc"), "gotoAndStop", 1);
      call(this, "-Mw39");
      callValue(read(clip, "]6=8H("), "}ZF-m", this);
    };
    write(clip, "+V+K", r0);
    set(r0, "__name__", ["+V+K"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*PHg6(", null);
    set(r1, "-Mw39", function f20() {
      let r2, s0, s2, s3, t1, t2;
      r2 = amount(get(this, "_propfixed4")) - 1;
      if (r2 == 1) {
        set(this, ")kFdY", call(get(get(this, "+-(0"), "32"), "*=_p_", "bebeh", get(read(clip, "=(,aA"), "1TsWo")));
      } else if (r2 == 4) {
        set(this, ")kFdY", call(get(get(this, "+-(0"), "32"), "*=_p_", "meumeu", get(read(clip, "=(,aA"), "1TsWo")));
      }
      if (get(this, ")kFdY") != null) {
        set(get(this, ")kFdY"), "_x", add(call(this, ",aR;-"), call(this, "}omcH", get(this, ")kFdY"))));
        set(get(this, ")kFdY"), "_y", add(call(this, "8;cxI"), call(this, ",ZHvt", get(this, ")kFdY"))));
        r2 = call(read(clip, "3Wt"), "random", 2);
        s0 = get(this, ")kFdY");
        s2 = get(get(this, "+-(0"), "5DZk5");
        if (r2 == 0) {
          s3 = 1;
        } else {
          s3 = -1;
        }
        set(s0, "_xscale", amount(s2) * amount(s3));
        s0 = get(this, ")kFdY");
        s2 = get(get(this, "+-(0"), "5DZk5");
        if (r2 == 0) {
          s3 = 1;
        } else {
          s3 = -1;
        }
        set(s0, "_yscale", amount(s2) * amount(s3));
        set(get(this, ")kFdY"), "_rotation", call(read(clip, "3Wt"), "random", 361));
        t1 = add(call(read(clip, "3Wt"), "random", get(get(this, ")kFdY"), "_totalframes")), 1);
        t2 = get(this, ")kFdY");
        call(t2, "gotoAndPlay", t1);
      }
    });
    set(r1, "4[-(J(", function f21() {
      let r2;
      set(this, "0=[m5", call(get(get(this, "+-(0"), "32"), "*=_p_", "points", get(read(clip, "=(,aA"), "=SfXp")));
      set(get(this, "0=[m5"), "_xscale", get(get(this, "+-(0"), "5DZk5"));
      set(get(this, "0=[m5"), "_yscale", get(get(this, "+-(0"), "5DZk5"));
      set(get(this, "0=[m5"), "_x", add(call(this, ",aR;-"), call(this, "}omcH", get(this, "0=[m5"))));
      set(get(this, "0=[m5"), "_y", add(call(this, "8;cxI"), call(this, ",ZHvt", get(this, "0=[m5"))));
      r2 = get(get(get(get(this, "0=[m5"), "smc"), "smc"), "+Da3+");
      set(r2, "text", call(read(clip, "3Wt"), "+_PpF", add(get(this, "_propfixed4"), 1)));
    });
    set(r1, ")kFdY", null);
    set(r1, " tq5)", function f22() {
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
      call(get(this, ")mQw+"), "removeMovieClip");
      set(this, ")mQw+", null);
      call(get(this, "0=[m5"), "removeMovieClip");
      set(this, "0=[m5", null);
      call(get(this, ")kFdY"), "removeMovieClip");
      set(this, ")kFdY", null);
    });
    set(r1, ";5zsB", function f23() {
      set(get(this, "4AF"), "_propfixed2", true);
      set(get(this, "1N-"), "_propfixed2", true);
    });
    set(r1, "8F]xi", function f24() {
      set(get(this, "4AF"), "5", true);
      set(get(this, "1N-"), "5", true);
    });
    set(r1, "5P(l((", function f25() {
      set(get(this, "4AF"), "_propfixed1", true);
      set(get(this, "1N-"), "_propfixed1", true);
    });
    set(r1, "8VH{D(", function f26() {
      set(get(this, "4AF"), "_propfixed0", true);
      set(get(this, "1N-"), "_propfixed0", true);
    });
    set(r1, "[uD*]", function f27() {
      set(this, "4rER-", true);
      call(get(get(this, ")mQw+"), "smc"), "gotoAndStop", 3);
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        call(get(get(get(this, ")mQw+"), "smc"), "smc"), "gotoAndStop", get(get(get(get(this, ")mQw+"), "smc"), "smc"), "_totalframes"));
        return undefined;
      } else if (get(this, ")kFdY") != null) {
        call(this, "4[-(J(");
      }
    });
    set(r1, "115(A(", function f28() {
      set(this, "4rER-", true);
      call(get(get(this, ")mQw+"), "smc"), "gotoAndStop", 2);
      if (call(read(clip, "}-VbH"), "9UeAW")) {
        call(get(get(get(this, ")mQw+"), "smc"), "smc"), "gotoAndStop", get(get(get(get(this, ")mQw+"), "smc"), "smc"), "_totalframes"));
        return undefined;
      } else if (get(this, ")kFdY") != null) {
        call(this, "4[-(J(");
      }
    });
    set(r1, "4rER-", null);
    set(r1, "}ZF-m", function f29() {
      let t1, s0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23, t24, t25, t26, t27, t28, t29;
      if (get(this, "} fcO")) {
        return undefined;
      } else {
        t1 = get(get(this, "1N-"), "_propfixed0");
        s0 = t1;
        if (t1) {
          t28 = get(get(this, "1N-"), "_propfixed1");
          s0 = t28;
          if (t28) {
            t29 = get(get(this, "1N-"), "_propfixed2");
            s0 = t29;
            if (t29) {
              s0 = get(get(this, "1N-"), "5");
            }
          }
        }
        if (s0) {
          call(get(this, "}J"), "gotoAndStop", 1);
          return undefined;
        } else {
          t2 = get(get(this, "1N-"), "_propfixed1");
          s0 = t2;
          if (t2) {
            t27 = get(get(this, "1N-"), "_propfixed2");
            s0 = t27;
            if (t27) {
              s0 = get(get(this, "1N-"), "5");
            }
          }
          if (s0) {
            call(get(this, "}J"), "gotoAndStop", 2);
            return undefined;
          } else {
            t3 = get(get(this, "1N-"), "_propfixed0");
            s0 = t3;
            if (t3) {
              t26 = get(get(this, "1N-"), "_propfixed1");
              s0 = t26;
              if (t26) {
                s0 = get(get(this, "1N-"), "5");
              }
            }
            if (s0) {
              call(get(this, "}J"), "gotoAndStop", 3);
              return undefined;
            } else {
              t4 = get(get(this, "1N-"), "_propfixed0");
              s0 = t4;
              if (t4) {
                t25 = get(get(this, "1N-"), "_propfixed2");
                s0 = t25;
                if (t25) {
                  s0 = get(get(this, "1N-"), "5");
                }
              }
              if (s0) {
                call(get(this, "}J"), "gotoAndStop", 4);
                return undefined;
              } else {
                t5 = get(get(this, "1N-"), "_propfixed0");
                s0 = t5;
                if (t5) {
                  t24 = get(get(this, "1N-"), "_propfixed2");
                  s0 = t24;
                  if (t24) {
                    s0 = get(get(this, "1N-"), "_propfixed1");
                  }
                }
                if (s0) {
                  call(get(this, "}J"), "gotoAndStop", 5);
                  return undefined;
                } else {
                  t6 = get(get(this, "1N-"), "_propfixed0");
                  s0 = t6;
                  if (t6) {
                    s0 = get(get(this, "1N-"), "_propfixed2");
                  }
                  if (s0) {
                    call(get(this, "}J"), "gotoAndStop", 6);
                    return undefined;
                  } else {
                    t7 = get(get(this, "1N-"), "_propfixed2");
                    s0 = t7;
                    if (t7) {
                      s0 = get(get(this, "1N-"), "_propfixed1");
                    }
                    if (s0) {
                      call(get(this, "}J"), "gotoAndStop", 7);
                      t22 = call(this, "*0FF-(");
                      s0 = t22;
                      if (t22) {
                        t23 = get(this, "((") == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                        s0 = t23;
                        if (t23) {
                          s0 = get(this, ")(") == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                        }
                      }
                      if (s0) {
                        call(this, "8+C5");
                      }
                      return undefined;
                    } else {
                      t8 = get(get(this, "1N-"), "_propfixed2");
                      s0 = t8;
                      if (t8) {
                        s0 = get(get(this, "1N-"), "5");
                      }
                      if (s0) {
                        call(get(this, "}J"), "gotoAndStop", 8);
                        t20 = call(this, "*0FF-(");
                        s0 = t20;
                        if (t20) {
                          t21 = get(this, "((") == 0;
                          s0 = t21;
                          if (t21) {
                            s0 = get(this, ")(") == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                          }
                        }
                        if (s0) {
                          call(this, "8+C5");
                        }
                        return undefined;
                      } else {
                        t9 = get(get(this, "1N-"), "_propfixed0");
                        s0 = t9;
                        if (t9) {
                          s0 = get(get(this, "1N-"), "_propfixed1");
                        }
                        if (s0) {
                          call(get(this, "}J"), "gotoAndStop", 9);
                          t18 = call(this, "*0FF-(");
                          s0 = t18;
                          if (t18) {
                            t19 = get(this, "((") == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                            s0 = t19;
                            if (t19) {
                              s0 = get(this, ")(") == 0;
                            }
                          }
                          if (s0) {
                            call(this, "8+C5");
                          }
                          return undefined;
                        } else {
                          t10 = get(get(this, "1N-"), "_propfixed0");
                          s0 = t10;
                          if (t10) {
                            s0 = get(get(this, "1N-"), "5");
                          }
                          if (s0) {
                            call(get(this, "}J"), "gotoAndStop", 10);
                            t16 = call(this, "*0FF-(");
                            s0 = t16;
                            if (t16) {
                              t17 = get(this, "((") == 0;
                              s0 = t17;
                              if (t17) {
                                s0 = get(this, ")(") == 0;
                              }
                            }
                            if (s0) {
                              call(this, "8+C5");
                            }
                            return undefined;
                          } else {
                            t11 = get(get(this, "1N-"), "5");
                            s0 = t11;
                            if (t11) {
                              s0 = get(get(this, "1N-"), "_propfixed1");
                            }
                            if (s0) {
                              call(get(this, "}J"), "gotoAndStop", 11);
                              return undefined;
                            } else if (get(get(this, "1N-"), "_propfixed0")) {
                              call(get(this, "}J"), "gotoAndStop", 12);
                              t15 = call(this, "*0FF-(");
                              s0 = t15;
                              if (t15) {
                                s0 = get(this, ")(") == 0;
                              }
                              if (s0) {
                                call(this, "8+C5");
                              }
                              return undefined;
                            } else if (get(get(this, "1N-"), "_propfixed2")) {
                              call(get(this, "}J"), "gotoAndStop", 13);
                              t14 = call(this, "*0FF-(");
                              s0 = t14;
                              if (t14) {
                                s0 = get(this, ")(") == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                              }
                              if (s0) {
                                call(this, "8+C5");
                              }
                              return undefined;
                            } else if (get(get(this, "1N-"), "_propfixed1")) {
                              call(get(this, "}J"), "gotoAndStop", 14);
                              t13 = call(this, "*0FF-(");
                              s0 = t13;
                              if (t13) {
                                s0 = get(this, "((") == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                              }
                              if (s0) {
                                call(this, "8+C5");
                              }
                              return undefined;
                            } else if (get(get(this, "1N-"), "5")) {
                              call(get(this, "}J"), "gotoAndStop", 15);
                              t12 = call(this, "*0FF-(");
                              s0 = t12;
                              if (t12) {
                                s0 = get(this, "((") == 0;
                              }
                              if (s0) {
                                call(this, "8+C5");
                              }
                              return undefined;
                            } else {
                              call(get(this, "}J"), "gotoAndStop", 16);
                              if (call(this, "*0FF-(")) {
                                call(this, "8+C5");
                                return undefined;
                              } else {
                                return undefined;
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
      }
    });
    set(r1, "1N-", null);
    set(r1, "+-(0", null);
    set(r1, "[=h9J(", function f30() {
      let r2, r3, r4, r5, r6, t1, s0, t2, t3, t4, t5, t6;
      if (call(this, "*0FF-(")) {
        return 1;
      } else {
        r2 = { "((": 0, ")(": 0 };
        r3 = { "((": get(read(clip, "=(,aA"), "4bqds"), ")(": 0 };
        r4 = { "((": get(read(clip, "=(,aA"), "4bqds"), ")(": get(read(clip, "=(,aA"), "4bqds") };
        r5 = { "((": 0, ")(": get(read(clip, "=(,aA"), "4bqds") };
        r6 = { "((": call(read(clip, "3Wt"), "9n6", get(get(this, "}J"), "_xmouse")), ")(": call(read(clip, "3Wt"), "9n6", get(get(this, "}J"), "_ymouse")) };
        t1 = !(amount(get(r6, "((")) > 0);
        s0 = t1;
        if (t1) {
          s0 = amount(get(r6, "((")) > amount(get(read(clip, "=(,aA"), "4bqds")) - 1;
        }
        if (s0) {
          return 1;
        } else {
          t2 = !(amount(get(r6, ")(")) > 0);
          s0 = t2;
          if (t2) {
            s0 = amount(get(r6, ")(")) > amount(get(read(clip, "=(,aA"), "4bqds")) - 1;
          }
          if (s0) {
            return 1;
          } else {
            t3 = call(this, "1Tqf3", r2, r3, get(this, "4"), r6);
            s0 = t3;
            if (t3) {
              s0 = !get(get(this, "4AF"), "_propfixed0");
            }
            if (s0) {
              return 2;
            } else {
              t4 = call(this, "1Tqf3", r3, r4, get(this, "4"), r6);
              s0 = t4;
              if (t4) {
                s0 = !get(get(this, "4AF"), "_propfixed1");
              }
              if (s0) {
                return 3;
              } else {
                t5 = call(this, "1Tqf3", r4, r5, get(this, "4"), r6);
                s0 = t5;
                if (t5) {
                  s0 = !get(get(this, "4AF"), "_propfixed2");
                }
                if (s0) {
                  return 4;
                } else {
                  t6 = call(this, "1Tqf3", r5, r2, get(this, "4"), r6);
                  s0 = t6;
                  if (t6) {
                    s0 = !get(get(this, "4AF"), "5");
                  }
                  if (s0) {
                    return 5;
                  } else {
                    return 1;
                  }
                }
              }
            }
          }
        }
      }
    });
    set(r1, "}C]J (", function f31() {
      return add(get(this, "_propfixed4"), 1);
    });
    set(r1, ",aR;-", function f32() {
      return add(amount(get(this, "((")) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(get(this, "+-(0"), "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}"));
    });
    set(r1, "8;cxI", function f33() {
      return add(amount(get(this, ")(")) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(get(this, "+-(0"), "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}"));
    });
    set(r1, ")mQw+", null);
    set(r1, "*0FF-(", function f34() {
      let t1, s0, t2, t3;
      t1 = get(get(this, "4AF"), "_propfixed0");
      s0 = t1;
      if (t1) {
        t2 = get(get(this, "4AF"), "_propfixed1");
        s0 = t2;
        if (t2) {
          t3 = get(get(this, "4AF"), "_propfixed2");
          s0 = t3;
          if (t3) {
            s0 = get(get(this, "4AF"), "5");
          }
        }
      }
      return s0;
    });
    set(r1, "1Tqf3", function f35(r2, r3, r4, r5) {
      let t1, s0, t2;
      t1 = call(this, "-6*]J(", r4, r2, r5);
      s0 = t1;
      if (t1) {
        t2 = call(this, "-6*]J(", r3, r4, r5);
        s0 = t2;
        if (t2) {
          s0 = !call(this, "-6*]J(", r3, r2, r5);
        }
      }
      if (s0) {
        return true;
      } else {
        return false;
      }
    });
    set(r1, "-6*]J(", function f36(r2, r3, r4) {
      return (amount(get(r3, "((")) - amount(get(r2, "(("))) * (amount(get(r4, ")(")) - amount(get(r2, ")("))) - (amount(get(r4, "((")) - amount(get(r2, "(("))) * (amount(get(r3, ")(")) - amount(get(r2, ")("))) > 0;
    });
    set(r1, "} fcO", null);
    set(r1, "-vFG", null);
    set(r1, "4", null);
    set(r1, "8+C5", function f37() {
      let r2;
      r2 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"), 1, 0, 0, 1, 0, 0);
      call(r2, "scale", amount(get(get(this, "}J"), "_xscale")) / 100, amount(get(get(this, "}J"), "_yscale")) / 100);
      call(r2, "translate", get(get(this, "}J"), "_x"), get(get(this, "}J"), "_y"));
      call(get(get(this, "+-(0"), "856=F("), "draw", get(this, "}J"), r2);
      call(get(this, "}J"), "removeMovieClip");
      set(this, "}J", null);
      set(this, "} fcO", true);
    });
    set(r1, "}xMhF", function f38() {
      let r2;
      if (get(this, "-vFG")) {
        return undefined;
      } else if (get(this, ")kFdY") != null) {
        call(get(this, ")kFdY"), "stop");
        r2 = create(get(get(read(clip, "[8X6+"), "0000"), "Matrix"), 1, 0, 0, 1, 0, 0);
        call(r2, "scale", amount(get(get(this, ")kFdY"), "_xscale")) / 100, amount(get(get(this, ")kFdY"), "_yscale")) / 100);
        call(r2, "translate", get(get(this, ")kFdY"), "_x"), get(get(this, ")kFdY"), "_y"));
        call(get(get(this, "+-(0"), "856=F("), "draw", get(this, ")kFdY"), r2);
        call(get(this, ")kFdY"), "removeMovieClip");
        set(this, ")kFdY", null);
        set(this, "-vFG", true);
      } else {
        return undefined;
      }
    });
    set(r1, "}J", null);
    set(r1, "0=[m5", null);
    set(r1, "9G56", null);
    set(r1, "onPress", function f39() {
      let t1, s0, r2, r3, r4, r5, r6, r7, t2, t3, t4, t5, t6, t7, t8;
      t1 = !call(read(clip, "}-VbH"), "4mok0");
      s0 = t1;
      if (t1) {
        s0 = !get(get(this, "+-(0"), "8+C5");
      }
      if (s0) {
        return undefined;
      } else {
        r2 = { "((": 0, ")(": 0 };
        r3 = { "((": get(read(clip, "=(,aA"), "4bqds"), ")(": 0 };
        r4 = { "((": get(read(clip, "=(,aA"), "4bqds"), ")(": get(read(clip, "=(,aA"), "4bqds") };
        r5 = { "((": 0, ")(": get(read(clip, "=(,aA"), "4bqds") };
        r6 = { "((": call(read(clip, "3Wt"), "9n6", get(get(this, "}J"), "_xmouse")), ")(": call(read(clip, "3Wt"), "9n6", get(get(this, "}J"), "_ymouse")) };
        r7 = { "_propfixed0": false, "_propfixed1": false, "_propfixed2": false, "5": false, "_propfixed4": get(this, "_propfixed4") };
        t2 = call(this, "1Tqf3", r2, r3, get(this, "4"), r6);
        s0 = t2;
        if (t2) {
          s0 = !get(get(this, "4AF"), "_propfixed0");
        }
        if (s0) {
          set(r7, "_propfixed0", true);
        }
        t3 = call(this, "1Tqf3", r3, r4, get(this, "4"), r6);
        s0 = t3;
        if (t3) {
          s0 = !get(get(this, "4AF"), "_propfixed1");
        }
        if (s0) {
          set(r7, "_propfixed1", true);
        }
        t4 = call(this, "1Tqf3", r4, r5, get(this, "4"), r6);
        s0 = t4;
        if (t4) {
          s0 = !get(get(this, "4AF"), "_propfixed2");
        }
        if (s0) {
          set(r7, "_propfixed2", true);
        }
        t5 = call(this, "1Tqf3", r5, r2, get(this, "4"), r6);
        s0 = t5;
        if (t5) {
          s0 = !get(get(this, "4AF"), "5");
        }
        if (s0) {
          set(r7, "5", true);
        }
        t6 = !get(r7, "_propfixed0");
        s0 = t6;
        if (t6) {
          t7 = !get(r7, "_propfixed1");
          s0 = t7;
          if (t7) {
            t8 = !get(r7, "_propfixed2");
            s0 = t8;
            if (t8) {
              s0 = !get(r7, "5");
            }
          }
        }
        if (s0) {
          return undefined;
        } else {
          call(get(this, "+-(0"), ")lJut", get(this, "(("), get(this, ")("), r7);
        }
      }
    });
    set(r1, "_propfixed4", null);
    set(r1, "4AF", null);
    set(r1, "}omcH", function f40(r2) {
      return amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(get(this, "+-(0"), "5DZk5")) / 100 / 2;
    });
    set(r1, ",ZHvt", function f41(r2) {
      return amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(get(this, "+-(0"), "5DZk5")) / 100 / 2;
    });
    set(r1, "toString", function f42() {
      return "Cell (" + toText(get(this, "((")) + "," + toText(get(this, ")(")) + ") [t:" + toText(get(get(this, "4AF"), "_propfixed0")) + " r:" + toText(get(get(this, "4AF"), "_propfixed1")) + " b:" + toText(get(get(this, "4AF"), "_propfixed2")) + " l:" + toText(get(get(this, "4AF"), "5")) + "] [t:" + toText(get(get(this, "1N-"), "_propfixed0")) + " r:" + toText(get(get(this, "1N-"), "_propfixed1")) + " b:" + toText(get(get(this, "1N-"), "_propfixed2")) + " l:" + toText(get(get(this, "1N-"), "5")) + "_propfixed0";
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = function f43(r2) {
      let v1_K;
      v1_K = this;
      set(this, "*B", call(read(clip, "_global"), "setInterval", function f44() {
        call(v1_K, ";LI");
      }, r2));
    };
    set(read(clip, " D(1"), "{-kxL", r0);
    set(r0, "__name__", [" D(1", "{-kxL"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "+TOS,(", function f45(v2, v3_5U4B) {
      return function f46() {
        let v4__propfixed0;
        v4__propfixed0 = create(get(read(clip, " D(1"), "{-kxL"), v3_5U4B);
        set(v4__propfixed0, ";LI", function f47() {
          call(v4__propfixed0, "stop");
          callValue(v2);
        });
      };
    });
    set(r0, "0{lc4", function f48(r2, r3) {
      let s1;
      call(get(get(read(clip, " D(1"), "{-kxL"), "-_d +"), "push", r2);
      if (r3 == null) {
        s1 = 0;
      } else {
        s1 = r3;
      }
      callValue(call(get(read(clip, " D(1"), "{-kxL"), "+TOS,(", function f49() {
        callValue(call(get(get(read(clip, " D(1"), "{-kxL"), "-_d +"), "shift"));
      }, s1));
    });
    set(r0, "7MX}5", function f50() {
      return amount(call(get(read(clip, "[8X6+"), "1ni"), "6{1o=(")) / 1000;
    });
    set(r1, "*B", null);
    set(r1, ";LI", function f51() {
    });
    set(r1, "stop", function f52() {
      if (get(this, "*B") != null) {
        call(read(clip, "_global"), "clearInterval", get(this, "*B"));
        set(this, "*B", null);
      } else {
        return undefined;
      }
    });
    r0 = function f53(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f54() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f55() {
      let t1;
      t1 = get(this, "9]A");
      set(this, "9]A", +amount(get(this, "9]A")) + 1);
      return t1;
    });
    r0 = function f56() {
      set(this, "length", 0);
    };
    write(clip, "0d2T", r0);
    set(r0, "__name__", ["0d2T"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "*](", function f57(r2) {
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
    set(r1, "+tq5)", function f58() {
      set(this, "1", null);
      set(this, "length", 0);
    });
    set(r1, "8UMQ(", function f59(r2) {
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
    set(r1, "5qt3+", function f60() {
      let s0;
      if (get(this, "1") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, "1"), 0);
      }
      return s0;
    });
    set(r1, "1", null);
    set(r1, "6k9+D", function f61() {
      return get(this, "1") == null;
    });
    set(r1, "iterator", function f62() {
      return { "1": get(this, "1"), "1ll a": function f63() {
        return get(this, "1") != null;
      }, "7Y-7": function f64() {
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
    set(r1, ",QC3", function f65(r2) {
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
    set(r1, "0f 5", function f66() {
      let s0;
      if (get(this, ";") == null) {
        s0 = null;
      } else {
        s0 = get(get(this, ";"), 0);
      }
      return s0;
    });
    set(r1, "length", null);
    set(r1, "(KA", function f67(r2) {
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
    set(r1, "1AF", function f68() {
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
    set(r1, "push", function f69(r2) {
      let r3;
      r3 = [r2, get(this, "1")];
      set(this, "1", r3);
      if (get(this, ";") == null) {
        set(this, ";", r3);
      }
      set(this, "length", +amount(get(this, "length")) + 1);
    });
    set(r1, ";", null);
    set(r1, "0ENPA", function f70(r2) {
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
    set(r1, "toString", function f71() {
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
    t12 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t12, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
    t13 = namesOf(r2);
    s0 = t13;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f72(r2) {
      set(this, "8lpZD(", 2);
      set(this, "21zZJ(", false);
      set(this, "-iB=", r2);
      set(this, "23ri)(", 0);
      set(this, "=yTeD", 0);
      set(this, " QiB8(", 0);
      set(this, "]Z}nw", true);
      set(this, "8+C5", false);
      set(this, "+}B(", create(read(clip, "0d2T")));
      set(this, "32", create(get(read(clip, "9K"), "+7U K"), r2));
      set(this, "0o*6", call(get(this, "32"), "*=_p_", "bground", get(read(clip, "=(,aA"), "4MvcB")));
      set(get(this, "0o*6"), "cacheAsBitmap", true);
      call(get(this, "0o*6"), "gotoAndStop", get(this, "8lpZD("));
      set(this, "*HfMs", call(get(this, "32"), "*=_p_", "select", get(read(clip, "=(,aA"), "=SfXp")));
      call(get(this, "*HfMs"), "stop");
      set(this, "2uAcM", call(get(this, "32"), "*=_p_", "trees", get(read(clip, "=(,aA"), "+2+bb")));
      set(get(this, "2uAcM"), "cacheAsBitmap", true);
      call(get(this, "2uAcM"), "gotoAndStop", get(this, "8lpZD("));
      set(this, "856=F(", create(get(get(read(clip, "[8X6+"), "}ZF-m"), "BitmapData"), get(read(clip, "=(,aA"), "[MqDO"), get(read(clip, "=(,aA"), "[MqDO"), true, 4095));
      set(this, "]TP8q", call(get(this, "32"), "18wU*", get(read(clip, "=(,aA"), "1TsWo")));
      call(get(this, "]TP8q"), "attachBitmap", get(this, "856=F("), get(read(clip, "=(,aA"), "1TsWo"));
      set(this, "=zw9C", call(get(this, "32"), "*=_p_", "fall", get(read(clip, "=(,aA"), "=SfXp")));
      set(get(this, "=zw9C"), "_visible", false);
      set(this, "}StDC", call(get(this, "32"), "*=_p_", "glow", get(read(clip, "=(,aA"), "1TsWo")));
      set(get(this, "}StDC"), "_visible", false);
      set(this, "2{cEC", call(get(this, "32"), "*=_p_", "hand", get(read(clip, "=(,aA"), "=SfXp")));
      set(get(this, "2{cEC"), "_visible", false);
      set(this, ";hbMC", call(get(this, "32"), "*=_p_", "invisible", get(read(clip, "=(,aA"), ",KBLC")));
      set(get(this, ";hbMC"), "_visible", false);
      call(read(clip, "}-VbH"), "5nwDR", false);
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "24LA-", null);
    set(r1, "+}B(", null);
    set(r1, "]TP8q", null);
    set(r1, "856=F(", null);
    set(r1, ")C2+F(", null);
    set(r1, "(hET+", function f73(r2) {
      let t1, s0, t2, t3;
      t1 = get(r2, "_propfixed0");
      s0 = t1;
      if (!t1) {
        t2 = get(r2, "_propfixed2");
        s0 = t2;
        if (!t2) {
          t3 = get(r2, "_propfixed1");
          s0 = t3;
          if (!t3) {
            s0 = get(r2, "5");
          }
        }
      }
      return s0;
    });
    set(r1, "994N=(", function f74() {
      if (get(read(clip, "=(,aA"), "{c;;4(")) {
        if (amount(add(get(this, "23ri)("), get(this, "=yTeD"))) < amount(get(this, " QiB8("))) {
          return undefined;
        }
      } else if (amount(add(get(this, "23ri)("), get(this, "=yTeD"))) < amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "[YyD-("))) {
        return undefined;
      }
      if (get(this, "23ri)(") == get(this, "=yTeD")) {
        call(this, "4[K{k", null);
      } else {
        call(this, "4[K{k", amount(get(this, "23ri)(")) > amount(get(this, "=yTeD")));
      }
    });
    set(r1, " tq5)", function f75() {
      call(get(this, "856=F("), "dispose");
      call(get(this, "0o*6"), "removeMovieClip");
      call(get(this, "2uAcM"), "removeMovieClip");
      call(this, "7UQBd");
    });
    set(r1, "-R*x6(", function f76(r2, r3, r4) {
      let r5, r6, r7, s0, t1, t2, t3, t4;
      r5 = get(r2, "((");
      r6 = get(r2, ")(");
      if (get(r3, "_propfixed0")) {
        r7 = get(get(get(this, ";AH0"), r5), amount(r6) - 1);
        s0 = r7 != null;
        if (r7 != null) {
          t4 = !get(get(r7, "4AF"), "_propfixed2");
          s0 = t4;
          if (t4) {
            s0 = get(get(r2, "4AF"), "_propfixed0");
          }
        }
        if (s0) {
          call(r7, ";5zsB");
          if (call(r7, "*0FF-(")) {
            call(this, "73[+j", r7, r4);
          }
          return undefined;
        }
      }
      if (get(r3, "5")) {
        r7 = get(get(get(this, ";AH0"), amount(r5) - 1), r6);
        s0 = r7 != null;
        if (r7 != null) {
          t3 = !get(get(r7, "4AF"), "_propfixed1");
          s0 = t3;
          if (t3) {
            s0 = get(get(r2, "4AF"), "5");
          }
        }
        if (s0) {
          call(r7, "5P(l((");
          if (call(r7, "*0FF-(")) {
            call(this, "73[+j", r7, r4);
          }
          return undefined;
        }
      }
      if (get(r3, "_propfixed1")) {
        r7 = get(get(get(this, ";AH0"), add(r5, 1)), r6);
        s0 = r7 != null;
        if (r7 != null) {
          t2 = !get(get(r7, "4AF"), "5");
          s0 = t2;
          if (t2) {
            s0 = get(get(r2, "4AF"), "_propfixed1");
          }
        }
        if (s0) {
          call(r7, "8F]xi");
          if (call(r7, "*0FF-(")) {
            call(this, "73[+j", r7, r4);
          }
          return undefined;
        }
      }
      if (get(r3, "_propfixed2")) {
        r7 = get(get(get(this, ";AH0"), r5), add(r6, 1));
        s0 = r7 != null;
        if (r7 != null) {
          t1 = !get(get(r7, "4AF"), "_propfixed0");
          s0 = t1;
          if (t1) {
            s0 = get(get(r2, "4AF"), "_propfixed2");
          }
        }
        if (s0) {
          call(r7, "8VH{D(");
          if (call(r7, "*0FF-(")) {
            call(this, "73[+j", r7, r4);
          }
          return undefined;
        }
      }
    });
    set(r1, "73[+j", function f77(r2, r3) {
      set(r2, "9G56", r3);
      if (r3) {
        if (get(this, "{9,B")) {
          call(r2, "[uD*]");
        } else {
          call(r2, "115(A(");
        }
        set(this, "23ri)(", add(get(this, "23ri)("), call(r2, "}C]J (")));
      } else {
        if (get(this, "{9,B")) {
          call(r2, "115(A(");
        } else {
          call(r2, "[uD*]");
        }
        set(this, "=yTeD", add(get(this, "=yTeD"), call(r2, "}C]J (")));
      }
    });
    set(r1, "}[gVn", null);
    set(r1, "13=z)", null);
    set(r1, "8lpZD(", null);
    set(r1, "6p5aQ", function f78() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, t1, s0, t2, r12, r13, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17, t18, t19, t20, t21, t22, t23;
      r2 = false;
      if (amount(call(get(read(clip, "9K"), "{-kxL"), "[L2")) < 15) {
        r2 = true;
      }
      r3 = 0;
      r4 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r6 = 0;
        r7 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r6) < amount(r7)) {
          turn();
          r8 = r6;
          r6 = +amount(r6) + 1;
          r9 = get(get(get(this, ";AH0"), r5), r8);
          if (!get(r9, "} fcO")) {
            r10 = get(get(get(this, ";AH0"), r5), add(r8, 1));
            r11 = get(get(get(this, ";AH0"), add(r5, 1)), r8);
            t1 = call(r9, "*0FF-(");
            s0 = t1;
            if (t1) {
              s0 = call(r10, "*0FF-(");
            }
            if (s0) {
              if (get(r9, "9G56") == get(r10, "9G56")) {
                set(get(r9, "1N-"), "_propfixed2", false);
                set(get(r10, "1N-"), "_propfixed0", false);
              }
            }
            t2 = call(r9, "*0FF-(");
            s0 = t2;
            if (t2) {
              s0 = call(r11, "*0FF-(");
            }
            if (s0) {
              if (get(r9, "9G56") == get(r11, "9G56")) {
                set(get(r9, "1N-"), "_propfixed1", false);
                set(get(r11, "1N-"), "5", false);
              }
            }
            s0 = r2;
            if (r2) {
              s0 = !get(r9, "-vFG");
            }
            if (s0) {
              call(r9, "}xMhF");
            }
            r12 = get(get(get(this, ";AH0"), r5), amount(r8) - 1);
            r13 = get(get(get(this, ";AH0"), amount(r5) - 1), r8);
            call(r9, "}ZF-m");
            if (call(r9, "*0FF-(")) {
              t3 = call(r13, "*0FF-(");
              s0 = t3;
              if (t3) {
                t22 = call(r12, "*0FF-(");
                s0 = t22;
                if (t22) {
                  t23 = call(r11, "*0FF-(");
                  s0 = t23;
                  if (t23) {
                    s0 = call(r10, "*0FF-(");
                  }
                }
              }
              if (s0) {
                call(r9, "8+C5");
              } else {
                s0 = r8 == 0;
                if (r8 == 0) {
                  t4 = call(r13, "*0FF-(");
                  s0 = t4;
                  if (t4) {
                    t21 = call(r10, "*0FF-(");
                    s0 = t21;
                    if (t21) {
                      s0 = call(r11, "*0FF-(");
                    }
                  }
                }
                if (s0) {
                  call(r9, "8+C5");
                } else {
                  t5 = r8 == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                  s0 = t5;
                  if (t5) {
                    t19 = call(r13, "*0FF-(");
                    s0 = t19;
                    if (t19) {
                      t20 = call(r12, "*0FF-(");
                      s0 = t20;
                      if (t20) {
                        s0 = call(r11, "*0FF-(");
                      }
                    }
                  }
                  if (s0) {
                    call(r9, "8+C5");
                  } else {
                    t6 = r5 == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                    s0 = t6;
                    if (t6) {
                      t17 = call(r13, "*0FF-(");
                      s0 = t17;
                      if (t17) {
                        t18 = call(r12, "*0FF-(");
                        s0 = t18;
                        if (t18) {
                          s0 = call(r10, "*0FF-(");
                        }
                      }
                    }
                    if (s0) {
                      call(r9, "8+C5");
                    } else {
                      s0 = r5 == 0;
                      if (r5 == 0) {
                        t7 = call(r11, "*0FF-(");
                        s0 = t7;
                        if (t7) {
                          t16 = call(r12, "*0FF-(");
                          s0 = t16;
                          if (t16) {
                            s0 = call(r10, "*0FF-(");
                          }
                        }
                      }
                      if (s0) {
                        call(r9, "8+C5");
                      } else {
                        s0 = r5 == 0;
                        if (r5 == 0) {
                          s0 = r8 == 0;
                          if (r8 == 0) {
                            t8 = call(r11, "*0FF-(");
                            s0 = t8;
                            if (t8) {
                              s0 = call(r10, "*0FF-(");
                            }
                          }
                        }
                        if (s0) {
                          call(r9, "8+C5");
                        } else {
                          t9 = r5 == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                          s0 = t9;
                          if (t9) {
                            s0 = r8 == 0;
                            if (r8 == 0) {
                              t15 = call(r13, "*0FF-(");
                              s0 = t15;
                              if (t15) {
                                s0 = call(r10, "*0FF-(");
                              }
                            }
                          }
                          if (s0) {
                            call(r9, "8+C5");
                          } else {
                            t10 = r5 == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                            s0 = t10;
                            if (t10) {
                              t13 = r8 == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                              s0 = t13;
                              if (t13) {
                                t14 = call(r13, "*0FF-(");
                                s0 = t14;
                                if (t14) {
                                  s0 = call(r12, "*0FF-(");
                                }
                              }
                            }
                            if (s0) {
                              call(r9, "8+C5");
                            } else {
                              s0 = r5 == 0;
                              if (r5 == 0) {
                                t11 = r8 == amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1;
                                s0 = t11;
                                if (t11) {
                                  t12 = call(r11, "*0FF-(");
                                  s0 = t12;
                                  if (t12) {
                                    s0 = call(r12, "*0FF-(");
                                  }
                                }
                              }
                              if (s0) {
                                call(r9, "8+C5");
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
      }
    });
    set(r1, "32", null);
    set(r1, "(,XVr", function f79(r2, r3, r4) {
      let r5, r6, r7;
      set(get(this, "2{cEC"), "_visible", false);
      r5 = amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100;
      r6 = 1;
      if (get(r4, "_propfixed0")) {
        r6 = 2;
      } else if (get(r4, "_propfixed1")) {
        r6 = 3;
      } else if (get(r4, "_propfixed2")) {
        r6 = 4;
      } else if (get(r4, "5")) {
        r6 = 5;
      }
      set(get(this, "}StDC"), "_visible", false);
      set(get(this, "}StDC"), "_x", add(amount(r2) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}")));
      set(get(this, "}StDC"), "_y", add(amount(r3) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}")));
      set(get(this, "}StDC"), "_xscale", get(this, "5DZk5"));
      set(get(this, "}StDC"), "_yscale", get(this, "5DZk5"));
      call(get(this, "}StDC"), "gotoAndStop", r6);
      set(get(this, "=zw9C"), "_x", add(amount(r2) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}")));
      set(get(this, "=zw9C"), "_y", add(amount(r3) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}")));
      r7 = create(read(clip, ",WWC+("), get(this, "=zw9C"), r6);
      set(r7, "7iP=3", callValue(read(clip, "]6=8H("), "1SExH", this));
      set(r7, ",0Kly", callValue(read(clip, "]6=8H("), "7;IrI", this));
      call(get(this, "+}B("), "*](", r7);
    });
    set(r1, "7UQBd", function f80() {
      let r2, r3, r4, r5, r6, r7;
      r2 = 0;
      r3 = get(read(clip, "=(,aA"), "[YyD-(");
      while (amount(r2) < amount(r3)) {
        turn();
        r4 = r2;
        r2 = +amount(r2) + 1;
        r5 = 0;
        r6 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r5) < amount(r6)) {
          turn();
          r7 = r5;
          r5 = +amount(r5) + 1;
          call(get(get(get(this, ";AH0"), r4), r7), " tq5)");
        }
      }
    });
    set(r1, ";AH0", null);
    set(r1, " QiB8(", null);
    set(r1, ";6aj0(", function f81() {
      let t1, t2;
      t1 = call(read(clip, "(GEO"), "+4o6D(");
      t2 = read(clip, "[Zk");
      return call(t2, "-5;Q", t1);
    });
    set(r1, "21zZJ(", null);
    set(r1, "8+C5", null);
    set(r1, "0D 6", function f82() {
      let t1, s0, t2, t3, r2, r3, r4, r5, r6, r7;
      if (amount(get(get(this, "+}B("), "length")) > 0) {
        r2 = call(get(this, "+}B("), "iterator");
        while (call(r2, "1ll a")) {
          turn();
          r3 = call(r2, "7Y-7");
          if (call(r3, "play")) {
            call(r3, "7iP=3");
            call(get(this, "+}B("), "0ENPA", r3);
          }
        }
        return undefined;
      } else {
        t1 = !call(read(clip, "}-VbH"), "4mok0");
        s0 = t1;
        if (!t1) {
          s0 = !call(read(clip, "}-VbH"), "+4Z+[");
        }
        if (s0) {
          return undefined;
        } else if (get(this, "8+C5")) {
          return undefined;
        } else {
          t2 = amount(get(get(this, "0o*6"), "_xmouse")) < amount(get(read(clip, "=(,aA"), "2QF=}"));
          s0 = t2;
          if (!t2) {
            s0 = amount(get(get(this, "0o*6"), "_xmouse")) > amount(get(read(clip, "=(,aA"), "[MqDO")) - amount(get(read(clip, "=(,aA"), "2QF=}"));
          }
          if (s0) {
            set(get(this, "2{cEC"), "_visible", false);
            set(get(this, "*HfMs"), "_visible", false);
            return undefined;
          } else {
            t3 = amount(get(get(this, "0o*6"), "_ymouse")) < amount(get(read(clip, "=(,aA"), "2QF=}"));
            s0 = t3;
            if (!t3) {
              s0 = amount(get(get(this, "0o*6"), "_ymouse")) > amount(get(read(clip, "=(,aA"), "[MqDO")) - amount(get(read(clip, "=(,aA"), "2QF=}"));
            }
            if (s0) {
              set(get(this, "2{cEC"), "_visible", false);
              set(get(this, "*HfMs"), "_visible", false);
              return undefined;
            } else {
              set(get(this, "2{cEC"), "_x", get(get(this, "0o*6"), "_xmouse"));
              set(get(this, "2{cEC"), "_y", get(get(this, "0o*6"), "_ymouse"));
              set(get(this, "2{cEC"), "_visible", true);
              r2 = call(read(clip, "3Wt"), "9n6", (amount(get(get(this, "0o*6"), "_xmouse")) - amount(get(read(clip, "=(,aA"), "2QF=}"))) / (amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100));
              r3 = call(read(clip, "3Wt"), "9n6", (amount(get(get(this, "0o*6"), "_ymouse")) - amount(get(read(clip, "=(,aA"), "2QF=}"))) / (amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100));
              r4 = get(get(get(this, ";AH0"), r2), r3);
              if (r4 != null) {
                if (call(r4, "*0FF-(")) {
                  return undefined;
                } else {
                  set(get(this, "*HfMs"), "_visible", true);
                  r5 = add(amount(get(r4, "((")) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}"));
                  r6 = add(amount(get(r4, ")(")) * amount(get(read(clip, "=(,aA"), "4bqds")) * amount(get(this, "5DZk5")) / 100, get(read(clip, "=(,aA"), "2QF=}"));
                  set(get(this, "*HfMs"), "_xscale", get(this, "5DZk5"));
                  set(get(this, "*HfMs"), "_yscale", get(this, "5DZk5"));
                  set(get(this, "*HfMs"), "_x", r5);
                  set(get(this, "*HfMs"), "_y", r6);
                  r7 = call(r4, "[=h9J(");
                  call(get(this, "*HfMs"), "gotoAndStop", r7);
                  set(get(this, "*HfMs"), "_visible", true);
                  if (r7 == 1) {
                    s0 = 2;
                  } else {
                    s0 = r7;
                  }
                  call(get(this, "2{cEC"), "gotoAndStop", s0);
                }
              } else {
                set(get(this, "*HfMs"), "_visible", false);
                set(get(this, "2{cEC"), "_visible", false);
                return undefined;
              }
            }
          }
        }
      }
    });
    set(r1, "=zw9C", null);
    set(r1, "0o*6", null);
    set(r1, "}StDC", null);
    set(r1, "2{cEC", null);
    set(r1, ";hbMC", null);
    set(r1, "*HfMs", null);
    set(r1, "2uAcM", null);
    set(r1, "031zE", null);
    set(r1, "23ri)(", null);
    set(r1, "]Z}nw", null);
    set(r1, ")lJut", function f83(r2, r3, r4) {
      let r5, t1, s0, t2, t3, t4, t5;
      if (get(this, "8+C5")) {
        return undefined;
      } else {
        set(get(this, "*HfMs"), "_visible", false);
        set(this, "8+C5", true);
        r5 = get(get(get(this, ";AH0"), r2), r3);
        t1 = !call(this, "-*Nt4(", r5, r4);
        s0 = t1;
        if (t1) {
          s0 = !call(this, "3Usn[", r2, r3, r4);
        }
        if (s0) {
          t4 = call(read(clip, "[Zk"), ")62y)(", r2, r3, r4);
          t5 = read(clip, "}-VbH");
          call(t5, ";ptpb", t4);
          return undefined;
        } else {
          t2 = call(read(clip, "[Zk"), ")62y)(", r2, r3, r4);
          t3 = read(clip, "}-VbH");
          call(t3, ",XIj,", t2);
        }
      }
    });
    set(r1, "6qHSI(", function f84() {
      call(this, "6p5aQ");
      set(this, "]Z}nw", false);
    });
    set(r1, "1SExH", function f85() {
      set(get(this, "}StDC"), "_visible", true);
      if (call(read(clip, "}-VbH"), "4mok0")) {
        set(get(this, "2{cEC"), "_visible", true);
      }
      call(this, "3CfVp");
      set(this, "8+C5", false);
      call(read(clip, "}-VbH"), "5nwDR", false);
    });
    set(r1, ")Kw3;", function f86() {
      call(read(clip, "}-VbH"), "7T4cF(");
      call(this, " tq5)");
    });
    set(r1, "+oD9l", function f87(r2, r3) {
      let r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, r14, r15, r16;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        r5 = get(r4, 2);
        set(this, "{9,B", !r2);
        if (get(this, "{9,B")) {
          call(read(clip, "}-VbH"), "0UN5I", get(read(clip, "=(,aA"), "}A)SZ"), get(read(clip, "=(,aA"), "{A)SZ"));
        } else {
          call(read(clip, "}-VbH"), "0UN5I", get(read(clip, "=(,aA"), "{A)SZ"), get(read(clip, "=(,aA"), "}A)SZ"));
        }
        r6 = amount(get(read(clip, "=(,aA"), "[MqDO")) - amount(get(read(clip, "=(,aA"), "2QF=}")) * 2;
        r7 = amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "4bqds"));
        set(this, "5DZk5", amount(r6) / amount(r7) * 100);
        set(get(this, "2{cEC"), "_xscale", get(this, "5DZk5"));
        set(get(this, "2{cEC"), "_yscale", get(this, "5DZk5"));
        set(get(this, "=zw9C"), "_xscale", get(this, "5DZk5"));
        set(get(this, "=zw9C"), "_yscale", get(this, "5DZk5"));
        set(this, ";AH0", create(read(clip, "Array")));
        r8 = 0;
        r9 = get(read(clip, "=(,aA"), "[YyD-(");
        while (amount(r8) < amount(r9)) {
          turn();
          r10 = r8;
          r8 = +amount(r8) + 1;
          set(get(this, ";AH0"), r10, create(read(clip, "Array")));
          r11 = 0;
          r12 = get(read(clip, "=(,aA"), "[YyD-(");
          while (amount(r11) < amount(r12)) {
            turn();
            r13 = r11;
            r11 = +amount(r11) + 1;
            r14 = get(get(r5, r10), r13);
            r15 = { "_propfixed0": get(r14, "_propfixed0"), "_propfixed1": get(r14, "_propfixed1"), "_propfixed2": get(r14, "_propfixed2"), "5": get(r14, "5"), "_propfixed4": get(r14, "_propfixed4") };
            r16 = create(read(clip, "+V+K"), this, r10, r13, r14, r15);
            set(get(get(this, ";AH0"), r10), r13, r16);
            set(this, " QiB8(", add(get(this, " QiB8("), call(r16, "}C]J (")));
            call(r16, "}ZF-m");
          }
        }
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        call(read(clip, "}-VbH"), "5nwDR", true);
        set(this, "]Z}nw", true);
        set(this, "031zE", get(get(get(this, ";AH0"), r5), r6));
        set(this, "21zZJ(", r2);
        set(this, "24LA-", r7);
        call(this, "]eyEY");
        if (call(read(clip, "}-VbH"), "9UeAW")) {
          call(this, "994N=(");
        }
        call(this, "(,XVr", r5, r6, r7);
      }
    });
    set(r1, "+Du}V", function f88() {
      call(this, "3CfVp");
      if (call(read(clip, "}-VbH"), "+4Z+[")) {
        if (call(read(clip, "}-VbH"), "4mok0")) {
          set(get(this, "2{cEC"), "_visible", true);
          set(get(this, "2{cEC"), "_xscale", get(this, "5DZk5"));
          set(get(this, "2{cEC"), "_yscale", get(this, "5DZk5"));
          set(get(this, ";hbMC"), "_visible", false);
        } else {
          set(get(this, "2{cEC"), "_visible", false);
          set(get(this, ";hbMC"), "_visible", true);
          call(get(this, ";hbMC"), "gotoAndStop", 1);
          set(get(this, ";hbMC"), "onRelease", function f89() {
          });
          set(get(this, ";hbMC"), "useHandCursor", false);
        }
      } else {
        return undefined;
      }
    });
    set(r1, "4fHu{", function f90() {
      let t1, s0;
      call(this, "3CfVp");
      t1 = !call(read(clip, "}-VbH"), "+4Z+[");
      s0 = t1;
      if (!t1) {
        s0 = call(read(clip, "}-VbH"), "9UeAW");
      }
      if (s0) {
        return undefined;
      } else if (call(read(clip, "}-VbH"), "4mok0")) {
        set(get(this, "2{cEC"), "_visible", false);
        set(get(this, "2{cEC"), "_xscale", get(this, "5DZk5"));
        set(get(this, "2{cEC"), "_yscale", get(this, "5DZk5"));
        set(get(this, ";hbMC"), "_visible", false);
      } else {
        set(get(this, "2{cEC"), "_visible", false);
        call(get(this, ";hbMC"), "gotoAndStop", 1);
        set(get(this, ";hbMC"), "_visible", true);
        set(get(this, ";hbMC"), "onRelease", function f91() {
        });
        set(get(this, ";hbMC"), "useHandCursor", false);
      }
    });
    set(r1, "7;IrI", function f92(r2, r3) {
      if (!(amount(r3) < 18)) {
        if (get(this, "]Z}nw")) {
          call(this, "}Wl0n");
          call(this, "994N=(");
          call(this, "6p5aQ");
          set(this, "]Z}nw", false);
          return;
        }
      }
    });
    set(r1, "8Z[e,(", function f93(r2) {
      let t1, t2;
      t1 = callValue(read(clip, "]6=8H("), ")Kw3;", this);
      t2 = get(read(clip, " D(1"), "{-kxL");
      callValue(call(t2, "+TOS,(", t1, 2000));
    });
    set(r1, "=yTeD", null);
    set(r1, "-iB=", null);
    set(r1, "5DZk5", null);
    set(r1, "{9,B", null);
    set(r1, "}Wl0n", function f94() {
      let r2, s0;
      r2 = get(this, "031zE");
      if (get(get(this, "24LA-"), "_propfixed0")) {
        call(r2, "8VH{D(");
      }
      if (get(get(this, "24LA-"), "_propfixed1")) {
        call(r2, "5P(l((");
      }
      if (get(get(this, "24LA-"), "_propfixed2")) {
        call(r2, ";5zsB");
      }
      if (get(get(this, "24LA-"), "5")) {
        call(r2, "8F]xi");
      }
      if (call(r2, "*0FF-(")) {
        if (get(this, "21zZJ(")) {
          set(r2, "9G56", true);
          if (get(this, "{9,B")) {
            call(r2, "[uD*]");
          } else {
            call(r2, "115(A(");
          }
        } else {
          set(r2, "9G56", false);
          if (get(this, "{9,B")) {
            call(r2, "115(A(");
          } else {
            call(r2, "[uD*]");
          }
        }
      }
      if (get(this, "21zZJ(")) {
        s0 = true;
      } else {
        s0 = false;
      }
      call(this, "-R*x6(", r2, get(this, "24LA-"), s0);
    });
    set(r1, "3CfVp", function f95() {
      let r2, t1, s0, t2, s1;
      r2 = "";
      t1 = get(this, "23ri)(") != null;
      s0 = t1;
      if (t1) {
        s0 = get(this, "=yTeD") != null;
      }
      if (s0) {
        r2 = toText(r2) + ("<div class=\"score0\">" + toText(get(this, "23ri)(")) + " </div>");
        r2 = toText(r2) + ("<div class=\"score1\">" + toText(get(this, "=yTeD")) + "</div>");
      }
      r2 = toText(r2) + "<p>";
      t2 = call(read(clip, "}-VbH"), "+4Z+[");
      s0 = t2;
      if (t2) {
        s0 = !call(read(clip, "}-VbH"), "9UeAW");
      }
      if (s0) {
        s0 = r2;
        if (call(read(clip, "}-VbH"), "4mok0")) {
          s1 = "A vous de jouer , $me !";
        } else {
          s1 = "Tour de votre adversaire : $other";
        }
        r2 = add(s0, s1);
      }
      r2 = toText(r2) + "</p>";
      call(read(clip, "}-VbH"), "+*[ W", r2);
    });
    set(r1, "]eyEY", function f96() {
      let r2, r3, t1, s0, t2, t3;
      r2 = get(this, "031zE");
      r3 = { "_propfixed0": get(get(r2, "4AF"), "_propfixed0"), "_propfixed1": get(get(r2, "4AF"), "_propfixed1"), "_propfixed2": get(get(r2, "4AF"), "_propfixed2"), "5": get(get(r2, "4AF"), "5"), "_propfixed4": call(r2, "}C]J (") };
      if (get(get(this, "24LA-"), "_propfixed0")) {
        set(r3, "_propfixed0", true);
      }
      if (get(get(this, "24LA-"), "_propfixed1")) {
        set(r3, "_propfixed1", true);
      }
      if (get(get(this, "24LA-"), "_propfixed2")) {
        set(r3, "_propfixed2", true);
      }
      if (get(get(this, "24LA-"), "5")) {
        set(r3, "5", true);
      }
      t1 = get(r3, "_propfixed0");
      s0 = t1;
      if (t1) {
        t2 = get(r3, "_propfixed1");
        s0 = t2;
        if (t2) {
          t3 = get(r3, "5");
          s0 = t3;
          if (t3) {
            s0 = get(r3, "_propfixed2");
          }
        }
      }
      if (s0) {
        if (get(this, "21zZJ(")) {
          set(this, "23ri)(", add(get(this, "23ri)("), get(r3, "_propfixed4")));
        } else {
          set(this, "=yTeD", add(get(this, "=yTeD"), get(r3, "_propfixed4")));
          return;
        }
      }
    });
    set(r1, "4[K{k", function f97(r2) {
      call(get(this, "}StDC"), "removeMovieClip");
      call(get(this, "2{cEC"), "removeMovieClip");
      call(get(this, ";hbMC"), "removeMovieClip");
      call(get(this, "=zw9C"), "removeMovieClip");
      call(get(this, "*HfMs"), "removeMovieClip");
      call(read(clip, "}-VbH"), "4[K{k", r2);
    });
    set(r1, "3Usn[", function f98(r2, r3, r4) {
      let r5, t1, s0, t2, t3, t4, t5, t6, t7, t8;
      if (get(r4, "_propfixed0")) {
        r5 = get(get(get(this, ";AH0"), r2), amount(r3) - 1);
        if (!get(get(r5, "4AF"), "_propfixed2")) {
          t7 = get(get(r5, "4AF"), "_propfixed0");
          s0 = t7;
          if (t7) {
            t8 = get(get(r5, "4AF"), "5");
            s0 = t8;
            if (t8) {
              s0 = get(get(r5, "4AF"), "_propfixed1");
            }
          }
          if (s0) {
            return true;
          }
        }
        return false;
      } else if (get(r4, "5")) {
        r5 = get(get(get(this, ";AH0"), amount(r2) - 1), r3);
        if (!get(get(r5, "4AF"), "_propfixed1")) {
          t5 = get(get(r5, "4AF"), "_propfixed0");
          s0 = t5;
          if (t5) {
            t6 = get(get(r5, "4AF"), "_propfixed2");
            s0 = t6;
            if (t6) {
              s0 = get(get(r5, "4AF"), "5");
            }
          }
          if (s0) {
            return true;
          }
        }
        return false;
      } else if (get(r4, "_propfixed1")) {
        r5 = get(get(get(this, ";AH0"), add(r2, 1)), r3);
        if (!get(get(r5, "4AF"), "5")) {
          t3 = get(get(r5, "4AF"), "_propfixed1");
          s0 = t3;
          if (t3) {
            t4 = get(get(r5, "4AF"), "_propfixed2");
            s0 = t4;
            if (t4) {
              s0 = get(get(r5, "4AF"), "_propfixed0");
            }
          }
          if (s0) {
            return true;
          }
        }
        return false;
      } else if (get(r4, "_propfixed2")) {
        r5 = get(get(get(this, ";AH0"), r2), add(r3, 1));
        if (!get(get(r5, "4AF"), "_propfixed0")) {
          t1 = get(get(r5, "4AF"), "_propfixed1");
          s0 = t1;
          if (t1) {
            t2 = get(get(r5, "4AF"), "_propfixed2");
            s0 = t2;
            if (t2) {
              s0 = get(get(r5, "4AF"), "5");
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
    set(r1, "-*Nt4(", function f99(r2, r3) {
      let t1, s0, t2, t3, t4;
      t1 = !get(get(r2, "4AF"), "_propfixed0");
      s0 = t1;
      if (t1) {
        s0 = !get(r3, "_propfixed0");
      }
      if (s0) {
        return false;
      } else {
        t2 = !get(get(r2, "4AF"), "_propfixed2");
        s0 = t2;
        if (t2) {
          s0 = !get(r3, "_propfixed2");
        }
        if (s0) {
          return false;
        } else {
          t3 = !get(get(r2, "4AF"), "_propfixed1");
          s0 = t3;
          if (t3) {
            s0 = !get(r3, "_propfixed1");
          }
          if (s0) {
            return false;
          } else {
            t4 = !get(get(r2, "4AF"), "5");
            s0 = t4;
            if (t4) {
              s0 = !get(r3, "5");
            }
            if (s0) {
              return false;
            } else {
              return true;
            }
          }
        }
      }
    });
    r0 = function f100() {
    };
    write(clip, "4+=I", r0);
    set(r0, "__name__", ["4+=I"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", null);
    r0 = function f101(r2, r3) {
      set(this, "}J", r2);
      set(get(this, "}J"), "_visible", true);
      call(get(this, "}J"), "gotoAndStop", r3);
      set(this, "7-,", 0);
    };
    write(clip, ",WWC+(", r0);
    set(r0, "__name__", [",WWC+("]);
    set(r0, "__interfaces__", [read(clip, "4+=I")]);
    implement(r0, read(clip, "4+=I"));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "7-,", null);
    set(r1, "}J", null);
    set(r1, "7iP=3", null);
    set(r1, ",0Kly", null);
    set(r1, "play", function f102() {
      let r2, t1, t2;
      r2 = get(get(read(clip, "9K"), "{-kxL"), "-V;B");
      set(this, "7-,", add(get(this, "7-,"), r2));
      t1 = call(read(clip, "3Wt"), "9n6", get(this, "7-,"));
      t2 = get(get(this, "}J"), "smc");
      call(t2, "gotoAndStop", t1);
      call(this, ",0Kly", get(this, "}J"), get(this, "7-,"));
      if (amount(get(this, "7-,")) < amount(get(get(get(this, "}J"), "smc"), "_totalframes")) - 1) {
        return false;
      } else {
        set(get(this, "}J"), "_visible", false);
        return true;
      }
    });
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(r0, "__res", {});
    try {
      set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      write(clip, "__eval", function f103(r2) {
        return read(clip, r2);
      });
      set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(read(clip, "[8X6+"), "Mouse", get(read(clip, "_global"), "Mouse"));
      call(get(read(clip, "[8X6+"), "Mouse"), "addListener", get(read(clip, "[8X6+"), "Mouse"));
      set(read(clip, "=(,aA"), "[YyD-(", 6);
      set(read(clip, "=(,aA"), "2QF=}", 25);
      set(read(clip, "=(,aA"), "{HRP1", amount(get(read(clip, "=(,aA"), "[YyD-(")) * amount(get(read(clip, "=(,aA"), "[YyD-(")) - 1);
      set(read(clip, "=(,aA"), "[MqDO", 300);
      set(read(clip, "=(,aA"), "5oMNO", 12);
      set(read(clip, "=(,aA"), "{6KbC", 6);
      set(read(clip, "=(,aA"), "4bqds", 40);
      set(read(clip, "=(,aA"), "4MvcB", 0);
      set(read(clip, "=(,aA"), "8gjh4", 1);
      set(read(clip, "=(,aA"), "5 fLh", 2);
      set(read(clip, "=(,aA"), "1TsWo", 3);
      set(read(clip, "=(,aA"), "=SfXp", 4);
      set(read(clip, "=(,aA"), "+2+bb", 5);
      set(read(clip, "=(,aA"), ",KBLC", 6);
      set(read(clip, "=(,aA"), "{c;;4(", true);
      set(read(clip, "=(,aA"), "}A)SZ", 16108323);
      set(read(clip, "=(,aA"), "{A)SZ", 13003825);
      set(get(read(clip, " D(1"), "{-kxL"), "-_d +", create(read(clip, "Array")));
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];
