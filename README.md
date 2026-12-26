# AKIOI · 洛谷题单

按算法编排的洛谷刷题站，分三块：**专项训练**（9 个 Part、2824 题）、**实用工具**、**真题模拟**。

章节编号与 [Coders-Note](https://cuberxl.github.io/Coders-Note/) 的笔记一一对应（B 基础、P 提高），每个 Part 都能直接跳到对应笔记。

经典题目参考《算法竞赛进阶指南》、AcWing 算法基础课 / 提高课与洛谷《深入浅出》，再按算法重新编排。每一章都从入门铺到省选——「算法基础」不等于简单。

在线访问：[cuberxl.github.io/AKIOI](https://cuberxl.github.io/AKIOI/)

![AKIOI 题单预览](docs/preview.png)

## 章节总览

编号与 [Coders-Note](https://cuberxl.github.io/Coders-Note/) 的笔记章节一一对应（B 为基础、P 为提高），每章末尾可直接跳到对应笔记。

| 编号 | 章 | 题数 | 难度跨度 | 笔记 |
| :-: | :-- | :-: | :-- | :-- |
| **0** | 前置能力 | 80 | 暂无评定 → NOI/NOI+/CTSC | — |
| **1** | 基础算法 | 200 | 入门 → NOI/NOI+/CTSC | — |
| **2** | 数据结构 | 566 | 暂无评定 → NOI/NOI+/CTSC | — |
| **3** | 搜索与图论 | 775 | 暂无评定 → NOI/NOI+/CTSC | — |
| **4** | 数学知识 | 439 | 暂无评定 → NOI/NOI+/CTSC | — |
| **5** | 动态规划 | 400 | 普及− → NOI/NOI+/CTSC | — |
| **6** | 贪心 | 80 | 入门 → NOI/NOI+/CTSC | — |
| **7** | 计算几何 | 159 | 暂无评定 → NOI/NOI+/CTSC | — |
| **8** | 高级搜索与基础专题 | 125 | 暂无评定 → NOI/NOI+/CTSC | — |

## 难度分布

| 难度 | 题数 | |
| :-- | :-: | :-- |
| 暂无评定 | 8 |  |
| 入门 | 40 | █ |
| 普及− | 288 | ████████ |
| 普及 | 427 | ████████████ |
| 普及+/提高− | 369 | ██████████ |
| 提高 | 452 | █████████████ |
| 提高+/省选− | 211 | ██████ |
| 省选/NOI− | 709 | ████████████████████ |
| NOI/NOI+/CTSC | 320 | █████████ |

## 章节明细

### 0 前置能力（80 题）

#### 前置

**编程语言基础、STL、输入输出、调试**（20 题）

- [B2001 入门测试题目](https://www.luogu.com.cn/problem/B2001) · 入门
- [B2020 分糖果](https://www.luogu.com.cn/problem/B2020) · 入门
- [B3706 [语言月赛202302] 晚秋绝诗](https://www.luogu.com.cn/problem/B3706) · 入门
- [B3984 [语言月赛 202406] 编程学习](https://www.luogu.com.cn/problem/B3984) · 入门
- [B4270 [蓝桥杯青少年组省赛 2023] 特殊运算符](https://www.luogu.com.cn/problem/B4270) · 入门
- [B4609 [JOI 2026 一次预选] 面积 / Area](https://www.luogu.com.cn/problem/B4609) · 入门
- [B2051 点和正方形的关系](https://www.luogu.com.cn/problem/B2051) · 入门
- [B3719 [语言月赛202303] Factorial B](https://www.luogu.com.cn/problem/B3719) · 入门
- [B3886 [语言月赛 202311] 数学选择题](https://www.luogu.com.cn/problem/B3886) · 入门
- [B4026 [语言月赛 202409] 灵感](https://www.luogu.com.cn/problem/B4026) · 入门
- [B2059 奇数求和](https://www.luogu.com.cn/problem/B2059) · 入门
- [B2078 含 k 个 3 的数](https://www.luogu.com.cn/problem/B2078) · 入门
- [B3698 [语言月赛202301] 一次函数](https://www.luogu.com.cn/problem/B3698) · 入门
- [B3816 [语言月赛 202308] 小粉兔的挂科与压力](https://www.luogu.com.cn/problem/B3816) · 入门
- [B2128 素数个数](https://www.luogu.com.cn/problem/B2128) · 入门
- [P1184 高手之在一起](https://www.luogu.com.cn/problem/P1184) · 普及−
- [B3737 [信息与未来 2018] 双十一](https://www.luogu.com.cn/problem/B3737) · 普及−
- [B4436 [语言月赛 202511] 彩云曼波](https://www.luogu.com.cn/problem/B4436) · 普及−
- [P1503 鬼子进村](https://www.luogu.com.cn/problem/P1503) · 普及+/提高−
- [P5478 [BJOI2015] 骑士的旅行](https://www.luogu.com.cn/problem/P5478) · 省选/NOI−

**递归与迭代**（20 题）

- [P1573 栈的操作](https://www.luogu.com.cn/problem/P1573) · 暂无评定
- [P2907 [USACO08OPEN] Roads Around The Farm S](https://www.luogu.com.cn/problem/P2907) · 入门
- [B2142 求 1+2+3+...+N 的值](https://www.luogu.com.cn/problem/B2142) · 入门
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P2089 烤鸡](https://www.luogu.com.cn/problem/P2089) · 普及−
- [B2143 进制转换](https://www.luogu.com.cn/problem/B2143) · 普及−
- [P1216 [IOI 1994 / USACO1.5] 数字三角形 Number Triangles](https://www.luogu.com.cn/problem/P1216) · 普及−
- [P1832 A+B Problem（再升级）](https://www.luogu.com.cn/problem/P1832) · 普及−
- [P1228 地毯填补问题](https://www.luogu.com.cn/problem/P1228) · 普及
- [P2040 打开所有的灯](https://www.luogu.com.cn/problem/P2040) · 普及
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P1743 矩阵 III](https://www.luogu.com.cn/problem/P1743) · 普及
- [P1236 算24点](https://www.luogu.com.cn/problem/P1236) · 普及+/提高−
- [B4225 [常州市赛 2024] 黑板](https://www.luogu.com.cn/problem/B4225) · 普及+/提高−
- [P2954 [USACO09OPEN] Grazing2 S](https://www.luogu.com.cn/problem/P2954) · 普及+/提高−
- [P2274 [HNOI2002] 树的排序](https://www.luogu.com.cn/problem/P2274) · 提高
- [P1707 刷题比赛](https://www.luogu.com.cn/problem/P1707) · 提高
- [P2977 [USACO10JAN] Cow Telephones G](https://www.luogu.com.cn/problem/P2977) · 提高
- [P1758 [NOI2009] 管道取珠](https://www.luogu.com.cn/problem/P1758) · 提高+/省选−
- [P4062 [Code+#1] Yazid 的新生舞会](https://www.luogu.com.cn/problem/P4062) · 省选/NOI−

**位运算基础**（20 题）

- [B2034 计算 2 的幂](https://www.luogu.com.cn/problem/B2034) · 入门
- [B4261 [GESP202503 三级] 2025](https://www.luogu.com.cn/problem/B4261) · 入门
- [P1100 高低位交换](https://www.luogu.com.cn/problem/P1100) · 普及−
- [B3618 寻找团伙](https://www.luogu.com.cn/problem/B3618) · 普及−
- [B3919 [语言月赛 202401] 二进制与一](https://www.luogu.com.cn/problem/B3919) · 普及−
- [B4577 [GESP202609 三级] 公共二进制位](https://www.luogu.com.cn/problem/B4577) · 普及−
- [P1562 还是 N 皇后](https://www.luogu.com.cn/problem/P1562) · 普及
- [B3695 集合运算 3](https://www.luogu.com.cn/problem/B3695) · 普及
- [B4175 [BCSP-X 2024 6 月初中组] 打孔纸带](https://www.luogu.com.cn/problem/B4175) · 普及
- [P1468 [IOI 1998 / USACO2.2] 派对灯 Party Lamps](https://www.luogu.com.cn/problem/P1468) · 普及+/提高−
- [P3917 异或序列](https://www.luogu.com.cn/problem/P3917) · 普及+/提高−
- [P4310 绝世好题](https://www.luogu.com.cn/problem/P4310) · 普及+/提高−
- [P4979 矿洞：坍塌](https://www.luogu.com.cn/problem/P4979) · 普及+/提高−
- [P1450 [HAOI2008] 硬币购物](https://www.luogu.com.cn/problem/P1450) · 提高
- [P2148 [SDOI2009] E&D](https://www.luogu.com.cn/problem/P2148) · 提高
- [P4060 [Code+#1] 可做题](https://www.luogu.com.cn/problem/P4060) · 提高
- [P5260 [JSOI2013] 超立方体](https://www.luogu.com.cn/problem/P5260) · 提高
- [P3220 [HNOI2012] 与非](https://www.luogu.com.cn/problem/P3220) · 省选/NOI−
- [P4892 GodFly的寻宝之旅](https://www.luogu.com.cn/problem/P4892) · 省选/NOI−
- [P4704 太极剑](https://www.luogu.com.cn/problem/P4704) · NOI/NOI+/CTSC

**数学基础：初等数论、集合、排列组合直觉**（20 题）

- [B4025 最大公约数](https://www.luogu.com.cn/problem/B4025) · 入门
- [P1125 [NOIP 2008 提高组] 笨小猴](https://www.luogu.com.cn/problem/P1125) · 普及−
- [P2118 [NOIP 2014 普及组] 比例简化](https://www.luogu.com.cn/problem/P2118) · 普及−
- [B4174 [BCSP-X 2024 6 月初中组] 厂房](https://www.luogu.com.cn/problem/B4174) · 普及
- [P4981 父子](https://www.luogu.com.cn/problem/P4981) · 普及
- [P14173 【MX-X23-T3】猜拳游戏](https://www.luogu.com.cn/problem/P14173) · 普及
- [P6870 [COCI 2019/2020 #5] Zapina](https://www.luogu.com.cn/problem/P6870) · 普及+/提高−
- [P6523 「Wdoi-1」加密通信](https://www.luogu.com.cn/problem/P6523) · 普及+/提高−
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高
- [P2675 《瞿葩的数字游戏》T3-三角圣地](https://www.luogu.com.cn/problem/P2675) · 提高
- [P4397 [JLOI2014] 聪明的燕姿](https://www.luogu.com.cn/problem/P4397) · 提高
- [P10463 Interval GCD](https://www.luogu.com.cn/problem/P10463) · 提高
- [P2155 [SDOI2008] 沙拉公主的困惑](https://www.luogu.com.cn/problem/P2155) · 提高+/省选−
- [P4466 [国家集训队] 和与积](https://www.luogu.com.cn/problem/P4466) · 省选/NOI−
- [P5982 [PA 2019] Trzy kule](https://www.luogu.com.cn/problem/P5982) · 省选/NOI−
- [B4572  [合肥市初中组 2025 T4] 幸运排列](https://www.luogu.com.cn/problem/B4572) · 省选/NOI−
- [P4318 完全平方数](https://www.luogu.com.cn/problem/P4318) · 省选/NOI−
- [P10269 实力派](https://www.luogu.com.cn/problem/P10269) · 省选/NOI−
- [P4827 [集训队互测 2011] Crash 的文明世界](https://www.luogu.com.cn/problem/P4827) · NOI/NOI+/CTSC
- [P11846 [USACO25FEB] Transforming Pairs P](https://www.luogu.com.cn/problem/P11846) · NOI/NOI+/CTSC

### 1 基础算法（200 题）

**排序：快排、归并排序、排序应用**（20 题）

- [P1152 欢乐的跳](https://www.luogu.com.cn/problem/P1152) · 入门
- [P1059 [NOIP 2006 普及组] 明明的随机数](https://www.luogu.com.cn/problem/P1059) · 普及−
- [P1097 [NOIP 2007 提高组] 统计数字](https://www.luogu.com.cn/problem/P1097) · 普及−
- [P1177 【模板】排序](https://www.luogu.com.cn/problem/P1177) · 普及−
- [P1458 [USACO2.1] 顺序的分数 Ordered Fractions](https://www.luogu.com.cn/problem/P1458) · 普及−
- [P1583 魔法照片](https://www.luogu.com.cn/problem/P1583) · 普及−
- [P1678 烦恼的高考志愿](https://www.luogu.com.cn/problem/P1678) · 普及−
- [P1803 凌乱的yyy / 线段覆盖](https://www.luogu.com.cn/problem/P1803) · 普及−
- [B2160 病人排队](https://www.luogu.com.cn/problem/B2160) · 普及−
- [P1142 [ECNA 1994] 轰炸](https://www.luogu.com.cn/problem/P1142) · 普及
- [P1230 智力大冲浪](https://www.luogu.com.cn/problem/P1230) · 普及
- [P1334 瑞瑞的木板](https://www.luogu.com.cn/problem/P1334) · 普及
- [P1889 [CEOI 1998] 士兵站队](https://www.luogu.com.cn/problem/P1889) · 普及
- [P2085 最小函数值](https://www.luogu.com.cn/problem/P2085) · 普及
- [P2390 地标访问](https://www.luogu.com.cn/problem/P2390) · 普及
- [P1417 烹调方案](https://www.luogu.com.cn/problem/P1417) · 普及+/提高−
- [P1868 饥饿的奶牛](https://www.luogu.com.cn/problem/P1868) · 普及+/提高−
- [P1712 [NOI2016] 区间](https://www.luogu.com.cn/problem/P1712) · 提高
- [P2534 [AHOI2012] 铁盘整理](https://www.luogu.com.cn/problem/P2534) · 提高
- [P2160 [SHOI2007] 书柜的尺寸](https://www.luogu.com.cn/problem/P2160) · 省选/NOI−

**整数二分与浮点二分**（20 题）

- [P1024 [NOIP 2001 提高组] 一元三次方程求解](https://www.luogu.com.cn/problem/P1024) · 普及−
- [P1733 猜数（IO交互版）](https://www.luogu.com.cn/problem/P1733) · 普及−
- [P2234 [HNOI2002] 营业额统计](https://www.luogu.com.cn/problem/P2234) · 普及−
- [P1314 [NOIP 2011 提高组] 聪明的质监员](https://www.luogu.com.cn/problem/P1314) · 普及
- [P1843 奶牛晒衣服](https://www.luogu.com.cn/problem/P1843) · 普及
- [P2370 yyy2015c01 的 U 盘](https://www.luogu.com.cn/problem/P2370) · 普及
- [P12413 「YLLOI-R1-T2」圣诞星](https://www.luogu.com.cn/problem/P12413) · 普及
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P2107 小 Z 的 AK 计划](https://www.luogu.com.cn/problem/P2107) · 普及+/提高−
- [P3745 [六省联考 2017] 期末考试](https://www.luogu.com.cn/problem/P3745) · 普及+/提高−
- [P12458 [JOI2025 预选赛 R2] 冰淇淋 / Softcream](https://www.luogu.com.cn/problem/P12458) · 普及+/提高−
- [P1528 切蛋糕【疑似错题】](https://www.luogu.com.cn/problem/P1528) · 提高
- [P1800 [ICPC 2005 Tehran R] Software](https://www.luogu.com.cn/problem/P1800) · 提高
- [P2571 [SCOI2010] 传送带](https://www.luogu.com.cn/problem/P2571) · 提高
- [P16393 [ECUSTPC 2026 Spring] 聚光灯下](https://www.luogu.com.cn/problem/P16393) · 提高
- [P2491 [SDOI2011] 消防](https://www.luogu.com.cn/problem/P2491) · 提高+/省选−
- [P1848 [USACO12OPEN] Bookshelf G](https://www.luogu.com.cn/problem/P1848) · 省选/NOI−
- [P8568 [JRKSJ R6] func](https://www.luogu.com.cn/problem/P8568) · 省选/NOI−
- [P15551 Get MiN? Get MeX! 加强版](https://www.luogu.com.cn/problem/P15551) · 省选/NOI−
- [P14485 [集训队互测 2018] 有向图](https://www.luogu.com.cn/problem/P14485) · NOI/NOI+/CTSC

**答案二分**（20 题）

- [P1102 A-B 数对](https://www.luogu.com.cn/problem/P1102) · 普及−
- [P1296 奶牛的耳语](https://www.luogu.com.cn/problem/P1296) · 普及−
- [P1918 保龄球](https://www.luogu.com.cn/problem/P1918) · 普及−
- [P2249 【深基13.例1】查找](https://www.luogu.com.cn/problem/P2249) · 普及−
- [P1182 数列分段 Section II](https://www.luogu.com.cn/problem/P1182) · 普及
- [P1570 KC 喝咖啡](https://www.luogu.com.cn/problem/P1570) · 普及
- [P1865 A % B Problem](https://www.luogu.com.cn/problem/P1865) · 普及
- [P2030 遥控车](https://www.luogu.com.cn/problem/P2030) · 普及
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1439 两个排列的最长公共子序列](https://www.luogu.com.cn/problem/P1439) · 普及+/提高−
- [P1730 最小密度路径](https://www.luogu.com.cn/problem/P1730) · 普及+/提高−
- [P2323 [HNOI2006] 公路修建问题](https://www.luogu.com.cn/problem/P2323) · 普及+/提高−
- [P2650 弹幕考察](https://www.luogu.com.cn/problem/P2650) · 普及+/提高−
- [P1565 牛宫](https://www.luogu.com.cn/problem/P1565) · 提高
- [P1768 天路](https://www.luogu.com.cn/problem/P1768) · 提高
- [P2375 [NOI2014] 动物园](https://www.luogu.com.cn/problem/P2375) · 提高
- [P1295 [TJOI2011] 书架](https://www.luogu.com.cn/problem/P1295) · 提高
- [P2538 [SCOI2008] 城堡](https://www.luogu.com.cn/problem/P2538) · 提高+/省选−
- [P2048 [NOI2010] 超级钢琴](https://www.luogu.com.cn/problem/P2048) · 省选/NOI−
- [P1676 「CMOI R0」Parallel Universe Shifter / Lattices in Circle](https://www.luogu.com.cn/problem/P1676) · NOI/NOI+/CTSC

**高精度加减乘除**（20 题）

- [P1009 [NOIP 1998 普及组] 阶乘之和](https://www.luogu.com.cn/problem/P1009) · 普及−
- [P1303 A*B Problem](https://www.luogu.com.cn/problem/P1303) · 普及−
- [P1581 A+B Problem（升级版）](https://www.luogu.com.cn/problem/P1581) · 普及−
- [P1604 B进制星球](https://www.luogu.com.cn/problem/P1604) · 普及−
- [P1781 宇宙总统](https://www.luogu.com.cn/problem/P1781) · 普及−
- [P1096 [NOIP 2007 普及组] Hanoi 双塔问题](https://www.luogu.com.cn/problem/P1096) · 普及
- [P1517 [ECNA 1988] 高精求小数幂](https://www.luogu.com.cn/problem/P1517) · 普及
- [P2005 A/B Problem II](https://www.luogu.com.cn/problem/P2005) · 普及
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1727 计算π](https://www.luogu.com.cn/problem/P1727) · 普及+/提高−
- [P1932 A+B  A-B  A*B  A/B A%B Problem](https://www.luogu.com.cn/problem/P1932) · 普及+/提高−
- [P1982 [NOIP 2013 普及组] 小朋友的数字](https://www.luogu.com.cn/problem/P1982) · 普及+/提高−
- [P1066 [NOIP 2006 提高组] 2^k 进制数](https://www.luogu.com.cn/problem/P1066) · 提高
- [P1431 找出伪币](https://www.luogu.com.cn/problem/P1431) · 提高
- [P1623 [CEOI 2007] 树的匹配 Treasury](https://www.luogu.com.cn/problem/P1623) · 提高
- [P1771 方程的解](https://www.luogu.com.cn/problem/P1771) · 提高
- [P1940 Reversible Number](https://www.luogu.com.cn/problem/P1940) · 提高
- [P1988 火炬](https://www.luogu.com.cn/problem/P1988) · 提高+/省选−
- [P1411 树](https://www.luogu.com.cn/problem/P1411) · 省选/NOI−
- [P1756 [NOI2009] 描边](https://www.luogu.com.cn/problem/P1756) · NOI/NOI+/CTSC

**前缀和与差分（一维/二维）**（20 题）

- [P1614 爱与愁的心痛](https://www.luogu.com.cn/problem/P1614) · 入门
- [P1387 最大正方形](https://www.luogu.com.cn/problem/P1387) · 普及−
- [P1481 魔族密码](https://www.luogu.com.cn/problem/P1481) · 普及−
- [B4106 [CSP-X2024 山东] 翻硬币](https://www.luogu.com.cn/problem/B4106) · 普及−
- [P1360 [USACO07MAR] Gold Balanced Lineup G](https://www.luogu.com.cn/problem/P1360) · 普及
- [P1627 [CQOI2009] 中位数](https://www.luogu.com.cn/problem/P1627) · 普及
- [P1934 封印](https://www.luogu.com.cn/problem/P1934) · 普及
- [P2309 loidc，卖卖萌](https://www.luogu.com.cn/problem/P2309) · 普及
- [P3078 [USACO13MAR] Poker Hands S](https://www.luogu.com.cn/problem/P3078) · 普及
- [P1220 关路灯](https://www.luogu.com.cn/problem/P1220) · 普及+/提高−
- [P1880 [NOI1995] 石子合并](https://www.luogu.com.cn/problem/P1880) · 普及+/提高−
- [P1438 无聊的数列](https://www.luogu.com.cn/problem/P1438) · 普及+/提高−
- [P2352 队爷的新书](https://www.luogu.com.cn/problem/P2352) · 普及+/提高−
- [P3368 【模板】树状数组 2](https://www.luogu.com.cn/problem/P3368) · 普及+/提高−
- [P1667 数列](https://www.luogu.com.cn/problem/P1667) · 提高
- [P2680 [NOIP 2015 提高组] 运输计划](https://www.luogu.com.cn/problem/P2680) · 提高
- [P2633 Count on a tree](https://www.luogu.com.cn/problem/P2633) · 提高+/省选−
- [P2316 [HNOI2005] 分形](https://www.luogu.com.cn/problem/P2316) · 省选/NOI−
- [P3228 [HNOI2013] 数列](https://www.luogu.com.cn/problem/P3228) · 省选/NOI−
- [P3543 [POI 2012] WYR-Leveling Ground](https://www.luogu.com.cn/problem/P3543) · NOI/NOI+/CTSC

**双指针算法（同向/相向）**（20 题）

- [P1094 [NOIP 2007 普及组] 纪念品分组](https://www.luogu.com.cn/problem/P1094) · 普及−
- [P3669 [USACO17OPEN] Paired Up S](https://www.luogu.com.cn/problem/P3669) · 普及−
- [B4228 [常州市赛 2024] 盒子](https://www.luogu.com.cn/problem/B4228) · 普及−
- [P9244 [蓝桥杯 2023 省 B] 子串简写](https://www.luogu.com.cn/problem/P9244) · 普及−
- [P3143 [USACO16OPEN] Diamond Collector S](https://www.luogu.com.cn/problem/P3143) · 普及
- [B4470 [山西编程未来星 2025] 矩阵游戏 / matrix](https://www.luogu.com.cn/problem/B4470) · 普及
- [P7305 [COCI 2018/2019 #1] Cipele](https://www.luogu.com.cn/problem/P7305) · 普及
- [P1381 单词背诵](https://www.luogu.com.cn/problem/P1381) · 普及+/提高−
- [P2698 [USACO12MAR] Flowerpot S](https://www.luogu.com.cn/problem/P2698) · 普及+/提高−
- [P5691 [NOI2001] 方程的解数](https://www.luogu.com.cn/problem/P5691) · 普及+/提高−
- [P6733 「Wdsr-2」间歇泉](https://www.luogu.com.cn/problem/P6733) · 普及+/提高−
- [P8792 [蓝桥杯 2022 国 A] 最大公约数](https://www.luogu.com.cn/problem/P8792) · 普及+/提高−
- [P2992 [USACO10OPEN] Triangle Counting G](https://www.luogu.com.cn/problem/P2992) · 提高
- [P4155 [SCOI2015] 国旗计划](https://www.luogu.com.cn/problem/P4155) · 提高
- [P7968 [COCI 2021/2022 #2] Osumnjičeni](https://www.luogu.com.cn/problem/P7968) · 提高
- [P5251 [LnOI2019] 第二代图灵机](https://www.luogu.com.cn/problem/P5251) · 提高+/省选−
- [P3580 [POI 2014] ZAL-Freight](https://www.luogu.com.cn/problem/P3580) · 省选/NOI−
- [P7561 [JOISC 2021] 道路の建設案 (Road Construction) (Day2)](https://www.luogu.com.cn/problem/P7561) · 省选/NOI−
- [P9407 [POI 2020/2021 R3] 素数和 / Suma liczb pierwszych](https://www.luogu.com.cn/problem/P9407) · 省选/NOI−
- [P9530 [JOIST 2022] 鱼 2 / Fish 2](https://www.luogu.com.cn/problem/P9530) · NOI/NOI+/CTSC

**位运算：lowbit 与状态压缩基础**（20 题）

- [B3908 [语言月赛 202312] 异或构造题？](https://www.luogu.com.cn/problem/B3908) · 入门
- [P4702 取石子](https://www.luogu.com.cn/problem/P4702) · 入门
- [P1226 【模板】快速幂](https://www.luogu.com.cn/problem/P1226) · 普及−
- [B3636 文字工作](https://www.luogu.com.cn/problem/B3636) · 普及−
- [B4061 位运算 2](https://www.luogu.com.cn/problem/B4061) · 普及−
- [P1461 [USACO2.1] 海明码 Hamming Codes](https://www.luogu.com.cn/problem/P1461) · 普及
- [P2326 AKN’s PPAP](https://www.luogu.com.cn/problem/P2326) · 普及
- [B3930 [GESP202312 五级] 烹饪问题](https://www.luogu.com.cn/problem/B3930) · 普及
- [P4144 大河的序列](https://www.luogu.com.cn/problem/P4144) · 普及
- [P1558 色板游戏](https://www.luogu.com.cn/problem/P1558) · 普及+/提高−
- [P2114 [NOI2014] 起床困难综合症](https://www.luogu.com.cn/problem/P2114) · 普及+/提高−
- [P4804 [CCC 2016] 生命中的圆](https://www.luogu.com.cn/problem/P4804) · 普及+/提高−
- [P4932 浏览器](https://www.luogu.com.cn/problem/P4932) · 普及+/提高−
- [P1357 花园](https://www.luogu.com.cn/problem/P1357) · 提高
- [P1633 二进制](https://www.luogu.com.cn/problem/P1633) · 提高
- [P3646 [APIO2015] 巴厘岛的雕塑](https://www.luogu.com.cn/problem/P3646) · 提高
- [P5177 签到](https://www.luogu.com.cn/problem/P5177) · 提高
- [P3211 [HNOI2011] XOR和路径](https://www.luogu.com.cn/problem/P3211) · 省选/NOI−
- [P4540 [HNOI2006] 军机调度](https://www.luogu.com.cn/problem/P4540) · 省选/NOI−
- [P4424 [HNOI/AHOI2018] 寻宝游戏](https://www.luogu.com.cn/problem/P4424) · NOI/NOI+/CTSC

**离散化**（20 题）

- [P1496 火烧赤壁](https://www.luogu.com.cn/problem/P1496) · 普及−
- [P3028 [USACO10OCT] Soda Machine G](https://www.luogu.com.cn/problem/P3028) · 普及−
- [P1327 数列排序](https://www.luogu.com.cn/problem/P1327) · 普及
- [P1975 [国家集训队] 排队](https://www.luogu.com.cn/problem/P1975) · 普及
- [P2286 [HNOI2004] 宠物收养场](https://www.luogu.com.cn/problem/P2286) · 普及
- [P3029 [USACO11NOV] Cow Lineup S](https://www.luogu.com.cn/problem/P3029) · 普及
- [P1637 三元上升子序列](https://www.luogu.com.cn/problem/P1637) · 普及+/提高−
- [P1955 [NOI2015] 程序自动分析](https://www.luogu.com.cn/problem/P1955) · 普及+/提高−
- [P2205 [USACO13JAN] 刷墙 Painting the Fence S](https://www.luogu.com.cn/problem/P2205) · 普及+/提高−
- [P2343 宝石管理系统](https://www.luogu.com.cn/problem/P2343) · 普及+/提高−
- [P2527 [SHOI2001] Panda 的烦恼](https://www.luogu.com.cn/problem/P2527) · 普及+/提高−
- [P2804 神秘数字](https://www.luogu.com.cn/problem/P2804) · 普及+/提高−
- [P1442 铁球落地](https://www.luogu.com.cn/problem/P1442) · 提高
- [P1533 可怜的狗狗](https://www.luogu.com.cn/problem/P1533) · 提高
- [P2061 [USACO07OPEN] City Horizon S](https://www.luogu.com.cn/problem/P2061) · 提高
- [P2448 无尽的生命](https://www.luogu.com.cn/problem/P2448) · 提高
- [P3046 [USACO12FEB] Symmetry G](https://www.luogu.com.cn/problem/P3046) · 提高
- [P3114 [USACO15JAN] Stampede S](https://www.luogu.com.cn/problem/P3114) · 提高
- [P2464 [SDOI2008] 郁闷的小 J](https://www.luogu.com.cn/problem/P2464) · 提高+/省选−
- [P2537 [AHOI2005] 穿越磁场](https://www.luogu.com.cn/problem/P2537) · 省选/NOI−

**区间合并**（20 题）

- [P1904 天际线](https://www.luogu.com.cn/problem/P1904) · 普及−
- [P1193 洛谷团队训练 VS 传统团队训练](https://www.luogu.com.cn/problem/P1193) · 普及
- [P1774 最接近神的人](https://www.luogu.com.cn/problem/P1774) · 普及
- [P1908 逆序对](https://www.luogu.com.cn/problem/P1908) · 普及
- [P2949 [USACO09OPEN] Work Scheduling G](https://www.luogu.com.cn/problem/P2949) · 普及
- [P1052 [NOIP 2005 提高组] 过河](https://www.luogu.com.cn/problem/P1052) · 普及+/提高−
- [P1884 [USACO12FEB] Overplanting S](https://www.luogu.com.cn/problem/P1884) · 普及+/提高−
- [P2070 [USACO13JAN] 刷墙 Painting the Fence B](https://www.luogu.com.cn/problem/P2070) · 普及+/提高−
- [P2163 [SHOI2007] 园丁的烦恼](https://www.luogu.com.cn/problem/P2163) · 普及+/提高−
- [P2318 [HNOI2005] 虚拟内存](https://www.luogu.com.cn/problem/P2318) · 普及+/提高−
- [P2652 同花顺](https://www.luogu.com.cn/problem/P2652) · 普及+/提高−
- [P2862 [USACO06JAN] Corral the Cows G](https://www.luogu.com.cn/problem/P2862) · 普及+/提高−
- [P2981 [USACO10FEB] Cows on Ice G](https://www.luogu.com.cn/problem/P2981) · 普及+/提高−
- [P1502 窗口的星星](https://www.luogu.com.cn/problem/P1502) · 提高
- [P1966 [NOIP 2013 提高组] 火柴排队](https://www.luogu.com.cn/problem/P1966) · 提高
- [P2127 序列排序](https://www.luogu.com.cn/problem/P2127) · 提高
- [P3066 [USACO12DEC] Running Away From the Barn G](https://www.luogu.com.cn/problem/P3066) · 提高
- [P3071 [USACO13JAN] Seating G](https://www.luogu.com.cn/problem/P3071) · 提高
- [P3117 [USACO15JAN] Cow Rectangles G](https://www.luogu.com.cn/problem/P3117) · 提高
- [P2497 [SDOI2012] 基站建设](https://www.luogu.com.cn/problem/P2497) · 提高+/省选−

**RMQ 区间最值查询**（20 题）

- [P1106 删数问题](https://www.luogu.com.cn/problem/P1106) · 普及
- [P1816 忠诚](https://www.luogu.com.cn/problem/P1816) · 普及
- [P2251 质量检测](https://www.luogu.com.cn/problem/P2251) · 普及
- [P2442 分数统计](https://www.luogu.com.cn/problem/P2442) · 普及
- [P2880 [USACO07JAN] Balanced Lineup G](https://www.luogu.com.cn/problem/P2880) · 普及
- [P4086 [USACO17DEC] My Cow Ate My Homework S](https://www.luogu.com.cn/problem/P4086) · 普及
- [P4392 [BalticOI 2007] Sound 静音问题](https://www.luogu.com.cn/problem/P4392) · 普及
- [P1668 [USACO04DEC] Cleaning Shifts S](https://www.luogu.com.cn/problem/P1668) · 普及+/提高−
- [P1997 faebdc 的烦恼](https://www.luogu.com.cn/problem/P1997) · 普及+/提高−
- [P2852 [USACO06DEC] Milk Patterns G](https://www.luogu.com.cn/problem/P2852) · 普及+/提高−
- [P3145 [USACO16OPEN] Splitting the Field G](https://www.luogu.com.cn/problem/P3145) · 普及+/提高−
- [P4734 [BalticOI 2015] Hacker](https://www.luogu.com.cn/problem/P4734) · 普及+/提高−
- [P2471 [SCOI2007] 降雨量](https://www.luogu.com.cn/problem/P2471) · 提高
- [P3794 签到题IV](https://www.luogu.com.cn/problem/P3794) · 提高
- [P3295 [SCOI2016] 萌萌哒](https://www.luogu.com.cn/problem/P3295) · 提高+/省选−
- [P1117 [NOI2016] 优秀的拆分](https://www.luogu.com.cn/problem/P1117) · 省选/NOI−
- [P3246 [HNOI2016] 序列](https://www.luogu.com.cn/problem/P3246) · 省选/NOI−
- [P4501 [ZJOI2018] 胖](https://www.luogu.com.cn/problem/P4501) · 省选/NOI−
- [P5283 [十二省联考 2019] 异或粽子](https://www.luogu.com.cn/problem/P5283) · 省选/NOI−
- [P4143 采集矿石](https://www.luogu.com.cn/problem/P4143) · NOI/NOI+/CTSC

### 2 数据结构（566 题）

#### 线性结构

**链表与邻接表**（20 题）

- [P1996 约瑟夫问题](https://www.luogu.com.cn/problem/P1996) · 普及−
- [P1160 队列安排](https://www.luogu.com.cn/problem/P1160) · 普及
- [P2201 数列编辑器](https://www.luogu.com.cn/problem/P2201) · 普及
- [B4533 [信息与未来 2026] 旅行计划](https://www.luogu.com.cn/problem/B4533) · 普及
- [P10466 邻值查找](https://www.luogu.com.cn/problem/P10466) · 普及
- [P12288 [蓝桥杯 2024 国 Java A] 栈](https://www.luogu.com.cn/problem/P12288) · 普及
- [P5462 X龙珠](https://www.luogu.com.cn/problem/P5462) · 普及+/提高−
- [P10729 [NOISG 2023 Qualification] Dolls](https://www.luogu.com.cn/problem/P10729) · 普及+/提高−
- [P15439 [蓝桥杯 2025 国 Python B] 连通块](https://www.luogu.com.cn/problem/P15439) · 普及+/提高−
- [P1792 [国家集训队] 种树](https://www.luogu.com.cn/problem/P1792) · 提高
- [P6412 [COCI 2008/2009 #3] BST](https://www.luogu.com.cn/problem/P6412) · 提高
- [P10478 生日礼物](https://www.luogu.com.cn/problem/P10478) · 提高
- [P11413 [EPXLQ2024 fall round] 好排列](https://www.luogu.com.cn/problem/P11413) · 提高
- [P15093 [UOI 2025 II Stage] Odd Rows](https://www.luogu.com.cn/problem/P15093) · 提高
- [P17723 [SCP-S 2026] 函数 / func](https://www.luogu.com.cn/problem/P17723) · 提高
- [P12646 [KOI 2024 Round 1] 升序](https://www.luogu.com.cn/problem/P12646) · 提高+/省选−
- [P5072 [Ynoi Easy Round 2015] 盼君勿忘](https://www.luogu.com.cn/problem/P5072) · 省选/NOI−
- [P10093 [ROIR 2022] 礼物 (Day 2)](https://www.luogu.com.cn/problem/P10093) · 省选/NOI−
- [P14417 [JOISC 2015] 防壁 / Walls](https://www.luogu.com.cn/problem/P14417) · 省选/NOI−
- [P14182 「FAOI-R8」豹邻跑恒](https://www.luogu.com.cn/problem/P14182) · NOI/NOI+/CTSC

**栈与队列**（20 题）

- [P1427 小鱼的数字游戏](https://www.luogu.com.cn/problem/P1427) · 入门
- [P3056 [USACO12NOV] Clumsy Cows S](https://www.luogu.com.cn/problem/P3056) · 普及−
- [P1588 [USACO07OPEN] Catch That Cow S](https://www.luogu.com.cn/problem/P1588) · 普及−
- [P4387 【深基15.习9】验证栈序列](https://www.luogu.com.cn/problem/P4387) · 普及
- [P1580 yyy loves Easter_Egg I](https://www.luogu.com.cn/problem/P1580) · 普及
- [P2278 [HNOI2003] 操作系统](https://www.luogu.com.cn/problem/P2278) · 普及
- [P2721 小 Q 的赚钱计划](https://www.luogu.com.cn/problem/P2721) · 普及
- [P1823 [COI 2007] Patrik 音乐会的等待](https://www.luogu.com.cn/problem/P1823) · 普及+/提高−
- [P2017 [USACO09DEC] Dizzy Cows G](https://www.luogu.com.cn/problem/P2017) · 普及+/提高−
- [P4316 绿豆蛙的归宿](https://www.luogu.com.cn/problem/P4316) · 普及+/提高−
- [P7229 [COCI 2015/2016 #3] SLON](https://www.luogu.com.cn/problem/P7229) · 普及+/提高−
- [P2130 狂奔的Wzf](https://www.luogu.com.cn/problem/P2130) · 普及+/提高−
- [P2396 yyy loves Maths VII](https://www.luogu.com.cn/problem/P2396) · 提高
- [P4741 [Wind Festival] Finding RhFe](https://www.luogu.com.cn/problem/P4741) · 提高
- [P2827 [NOIP 2016 提高组] 蚯蚓](https://www.luogu.com.cn/problem/P2827) · 提高
- [P10174 「OICon-02」Great Segments](https://www.luogu.com.cn/problem/P10174) · 提高
- [P2495 【模板】虚树 / [SDOI2011] 消耗战](https://www.luogu.com.cn/problem/P2495) · 省选/NOI−
- [P4436 [HNOI/AHOI2018] 游戏](https://www.luogu.com.cn/problem/P4436) · 省选/NOI−
- [P2917 [USACO08NOV] Toys G](https://www.luogu.com.cn/problem/P2917) · 省选/NOI−
- [P6246 [IOI 2000] 邮局 加强版 加强版](https://www.luogu.com.cn/problem/P6246) · NOI/NOI+/CTSC

**单调栈与单调队列**（20 题）

- [P3510 [POI 2010] JED-Ones](https://www.luogu.com.cn/problem/P3510) · 暂无评定
- [P1203 [IOI 1993 / USACO1.1] 坏掉的项链 Broken Necklace](https://www.luogu.com.cn/problem/P1203) · 普及−
- [P2866 [USACO06NOV] Bad Hair Day S](https://www.luogu.com.cn/problem/P2866) · 普及
- [P5788 【模板】单调栈](https://www.luogu.com.cn/problem/P5788) · 普及
- [P1750 出栈序列](https://www.luogu.com.cn/problem/P1750) · 普及
- [P2629 好消息，坏消息](https://www.luogu.com.cn/problem/P2629) · 普及
- [P2422 良好的感觉](https://www.luogu.com.cn/problem/P2422) · 普及+/提高−
- [P5923 [IOI 2004] empodia 障碍段](https://www.luogu.com.cn/problem/P5923) · 普及+/提高−
- [P1419 寻找段落](https://www.luogu.com.cn/problem/P1419) · 普及+/提高−
- [P2216 [HAOI2007] 理想的正方形](https://www.luogu.com.cn/problem/P2216) · 普及+/提高−
- [P3088 [USACO13NOV] Crowded Cows S](https://www.luogu.com.cn/problem/P3088) · 普及+/提高−
- [P5300 [GXOI/GZOI2019] 与或和](https://www.luogu.com.cn/problem/P5300) · 提高
- [P6283 [USACO20OPEN] The Moo Particle S](https://www.luogu.com.cn/problem/P6283) · 提高
- [P1782 旅行商的背包](https://www.luogu.com.cn/problem/P1782) · 提高
- [P2950 [USACO09OPEN] Bovine Embroidery G](https://www.luogu.com.cn/problem/P2950) · 提高
- [P3411 序列变换](https://www.luogu.com.cn/problem/P3411) · 提高
- [P3722 [AHOI2017/HNOI2017] 影魔](https://www.luogu.com.cn/problem/P3722) · 提高+/省选−
- [P2178 [NOI2015] 品酒大会](https://www.luogu.com.cn/problem/P2178) · 省选/NOI−
- [P4443 [COCI 2017/2018 #3] Dojave](https://www.luogu.com.cn/problem/P4443) · 省选/NOI−
- [P3084 [USACO13OPEN] Photo G](https://www.luogu.com.cn/problem/P3084) · 省选/NOI−

**Hash 表**（20 题）

- [P2957 [USACO09OCT] Barn Echoes G](https://www.luogu.com.cn/problem/P2957) · 普及−
- [P4305 [JLOI2011] 不重复数字](https://www.luogu.com.cn/problem/P4305) · 普及−
- [P2580 于是他错误的点名开始了](https://www.luogu.com.cn/problem/P2580) · 普及
- [P11615 【模板】哈希表](https://www.luogu.com.cn/problem/P11615) · 普及
- [P16201 【MX-S13-T1】旋转工艺](https://www.luogu.com.cn/problem/P16201) · 普及
- [P1470 [IOI 1996 / USACO2.3] 最长前缀 Longest Prefix](https://www.luogu.com.cn/problem/P1470) · 普及+/提高−
- [P2312 [NOIP 2014 提高组] 解方程](https://www.luogu.com.cn/problem/P2312) · 普及+/提高−
- [P3134 [USACO16JAN] Lights Out G](https://www.luogu.com.cn/problem/P3134) · 普及+/提高−
- [P13718 [GCPC 2024] Copycat Catcher](https://www.luogu.com.cn/problem/P13718) · 普及+/提高−
- [P2353 背单词](https://www.luogu.com.cn/problem/P2353) · 提高
- [P3082 [USACO13MAR] Necklace G](https://www.luogu.com.cn/problem/P3082) · 提高
- [P3471 [POI 2008] POC-Trains](https://www.luogu.com.cn/problem/P3471) · 提高
- [P16780 ⌈Xzy OI R1 T2⌋ 成成边](https://www.luogu.com.cn/problem/P16780) · 提高
- [P3170 [CQOI2015] 标识设计](https://www.luogu.com.cn/problem/P3170) · 提高+/省选−
- [P2757 [国家集训队] 等差子序列](https://www.luogu.com.cn/problem/P2757) · 省选/NOI−
- [P3298 [SDOI2013] 泉](https://www.luogu.com.cn/problem/P3298) · 省选/NOI−
- [P6658 边三连通分量](https://www.luogu.com.cn/problem/P6658) · 省选/NOI−
- [P2282 [HNOI2003] 历史年份](https://www.luogu.com.cn/problem/P2282) · NOI/NOI+/CTSC
- [P1933 [NOI2010] 旅行路线](https://www.luogu.com.cn/problem/P1933) · NOI/NOI+/CTSC
- [P17876 [FJCPC 2026] 夜空之猴](https://www.luogu.com.cn/problem/P17876) · NOI/NOI+/CTSC

#### 字符串结构

**KMP**（20 题）

- [P10479 匹配统计](https://www.luogu.com.cn/problem/P10479) · 普及
- [P3618 误会](https://www.luogu.com.cn/problem/P3618) · 普及+/提高−
- [P8085 [COCI 2011/2012 #4] KRIPTOGRAM](https://www.luogu.com.cn/problem/P8085) · 普及+/提高−
- [P10915 [蓝桥杯 2024 国 B] 最长回文前后缀](https://www.luogu.com.cn/problem/P10915) · 普及+/提高−
- [P3435 [POI 2006] OKR-Periods of Words](https://www.luogu.com.cn/problem/P3435) · 提高
- [P5256 [JSOI2013] 编程作业](https://www.luogu.com.cn/problem/P5256) · 提高
- [P8142 [ICPC 2020 WF] Which Planet is This?!](https://www.luogu.com.cn/problem/P8142) · 提高
- [P13790 「CZOI-R6」Border](https://www.luogu.com.cn/problem/P13790) · 提高
- [P5770 [JSOI2016] 无界单词](https://www.luogu.com.cn/problem/P5770) · 提高+/省选−
- [P5410 【模板】扩展 KMP / exKMP（Z 函数）](https://www.luogu.com.cn/problem/P5410) · 提高+/省选−
- [P17556 「WWOI R4」WsW 的数字](https://www.luogu.com.cn/problem/P17556) · 提高+/省选−
- [P3454 [POI 2007] OSI-Axes of Symmetry](https://www.luogu.com.cn/problem/P3454) · 省选/NOI−
- [P6080 [USACO05DEC] Cow Patterns G](https://www.luogu.com.cn/problem/P6080) · 省选/NOI−
- [P10716 【MX-X1-T4】「KDOI-05」简单的字符串问题](https://www.luogu.com.cn/problem/P10716) · 省选/NOI−
- [P9576 「TAOI-2」Ciallo～(∠・ω< )⌒★](https://www.luogu.com.cn/problem/P9576) · 省选/NOI−
- [P15549 「Stoi2037」不能说的秘密](https://www.luogu.com.cn/problem/P15549) · 省选/NOI−
- [P3269 [JLOI2016] 字符串覆盖](https://www.luogu.com.cn/problem/P3269) · NOI/NOI+/CTSC
- [P4156 [WC2016] 论战捆竹竿](https://www.luogu.com.cn/problem/P4156) · NOI/NOI+/CTSC
- [P7582 「RdOI R2」风雨(rain)](https://www.luogu.com.cn/problem/P7582) · NOI/NOI+/CTSC
- [P5334 [JSOI2019] 节日庆典](https://www.luogu.com.cn/problem/P5334) · NOI/NOI+/CTSC

**Trie**（20 题）

- [P3879 [TJOI2010] 阅读理解](https://www.luogu.com.cn/problem/P3879) · 普及−
- [P5266 【深基17.例6】学籍管理](https://www.luogu.com.cn/problem/P5266) · 普及
- [P1688 新单词接龙问题](https://www.luogu.com.cn/problem/P1688) · 普及+/提高−
- [P2536 [AHOI2005] 病毒检测](https://www.luogu.com.cn/problem/P2536) · 普及+/提高−
- [P3449 [POI 2006] PAL-Palindromes](https://www.luogu.com.cn/problem/P3449) · 普及+/提高−
- [P5335 [THUSC 2016] 补退选](https://www.luogu.com.cn/problem/P5335) · 普及+/提高−
- [P1666 前缀单词](https://www.luogu.com.cn/problem/P1666) · 提高
- [P4407 [JSOI2009] 电子字典](https://www.luogu.com.cn/problem/P4407) · 提高
- [P5629 【AFOI-19】区间与除法](https://www.luogu.com.cn/problem/P5629) · 提高
- [P6286 [COCI 2016/2017 #1] Cezar](https://www.luogu.com.cn/problem/P6286) · 提高
- [P3796 AC 自动机（简单版 II）](https://www.luogu.com.cn/problem/P3796) · 提高+/省选−
- [P3109 [USACO14OPEN] Code Breaking G](https://www.luogu.com.cn/problem/P3109) · 省选/NOI−
- [P3732 [HAOI2017] 供给侧改革](https://www.luogu.com.cn/problem/P3732) · 省选/NOI−
- [P4098 [HEOI2013] ALO](https://www.luogu.com.cn/problem/P4098) · 省选/NOI−
- [P4735 最大异或和](https://www.luogu.com.cn/problem/P4735) · 省选/NOI−
- [P5768 [CQOI2016] 路由表](https://www.luogu.com.cn/problem/P5768) · 省选/NOI−
- [P6072 『MdOI R1』Path](https://www.luogu.com.cn/problem/P6072) · 省选/NOI−
- [P6623 [省选联考 2020 A 卷] 树](https://www.luogu.com.cn/problem/P6623) · 省选/NOI−
- [P3783 [SDOI2017] 天才黑客](https://www.luogu.com.cn/problem/P3783) · NOI/NOI+/CTSC
- [P5841 [CTSC2011] 字符串重排](https://www.luogu.com.cn/problem/P5841) · NOI/NOI+/CTSC

**AC 自动机**（20 题）

- [P4421 [COCI 2017/2018 #1] Lozinke](https://www.luogu.com.cn/problem/P4421) · 普及+/提高−
- [P4824 [USACO15FEB] Censoring S](https://www.luogu.com.cn/problem/P4824) · 提高
- [P2444 [POI 2000 R1] 病毒](https://www.luogu.com.cn/problem/P2444) · 提高+/省选−
- [P3121 [USACO15FEB] Censoring G](https://www.luogu.com.cn/problem/P3121) · 提高+/省选−
- [P3311 [SDOI2014] 数数](https://www.luogu.com.cn/problem/P3311) · 提高+/省选−
- [P4052 [JSOI2007] 文本生成器](https://www.luogu.com.cn/problem/P4052) · 提高+/省选−
- [P5357 【模板】AC 自动机](https://www.luogu.com.cn/problem/P5357) · 提高+/省选−
- [P9196 [JOI Open 2016] 销售基因链 / Selling RNA Strands](https://www.luogu.com.cn/problem/P9196) · 提高+/省选−
- [P2603 [ZJOI2008] 无序运动](https://www.luogu.com.cn/problem/P2603) · 省选/NOI−
- [P3883 [JLOI2008] 棋局定式](https://www.luogu.com.cn/problem/P3883) · 省选/NOI−
- [P4569 [BJWC2011] 禁忌](https://www.luogu.com.cn/problem/P4569) · 省选/NOI−
- [P5319 [BJOI2019] 奥术神杖](https://www.luogu.com.cn/problem/P5319) · 省选/NOI−
- [P6257 [ICPC 2019 WF] First of Her Name](https://www.luogu.com.cn/problem/P6257) · 省选/NOI−
- [P8147 [JRKSJ R4] Salieri](https://www.luogu.com.cn/problem/P8147) · 省选/NOI−
- [P9089 「SvR-2」Work](https://www.luogu.com.cn/problem/P9089) · 省选/NOI−
- [P5599 【XR-4】文本编辑器](https://www.luogu.com.cn/problem/P5599) · NOI/NOI+/CTSC
- [P8011 「Wdsr-3」蓬莱药局（gene）](https://www.luogu.com.cn/problem/P8011) · NOI/NOI+/CTSC
- [P8571 [JRKSJ R6] Dedicatus545](https://www.luogu.com.cn/problem/P8571) · NOI/NOI+/CTSC
- [P10176 「OICon-02」Native Faith](https://www.luogu.com.cn/problem/P10176) · NOI/NOI+/CTSC
- [P13665 「TPOI-5D」「僕は…」](https://www.luogu.com.cn/problem/P13665) · NOI/NOI+/CTSC

**后缀数组**（20 题）

- [P2870 [USACO07DEC] Best Cow Line G](https://www.luogu.com.cn/problem/P2870) · 普及+/提高−
- [P5546 [POI 2000 R3] 公共串](https://www.luogu.com.cn/problem/P5546) · 普及+/提高−
- [P8617 [蓝桥杯 2014 国 AC] 重复模式](https://www.luogu.com.cn/problem/P8617) · 普及+/提高−
- [P3763 [TJOI2017] DNA](https://www.luogu.com.cn/problem/P3763) · 提高+/省选−
- [P4248 [AHOI2013] 差异](https://www.luogu.com.cn/problem/P4248) · 提高+/省选−
- [P7456 [CERC2018] The ABCD Murderer](https://www.luogu.com.cn/problem/P7456) · 提高+/省选−
- [P2463 [SDOI2008] Sandy 的卡片](https://www.luogu.com.cn/problem/P2463) · 省选/NOI−
- [P3649 [APIO2014] 回文串](https://www.luogu.com.cn/problem/P3649) · 省选/NOI−
- [P3975 [TJOI2015] 弦论](https://www.luogu.com.cn/problem/P3975) · 省选/NOI−
- [P4112 [HEOI2015] 最短不公共子串](https://www.luogu.com.cn/problem/P4112) · 省选/NOI−
- [P5341 [TJOI2019] 甲苯先生和大中锋的字符串](https://www.luogu.com.cn/problem/P5341) · 省选/NOI−
- [P5479 [BJOI2015] 隐身术](https://www.luogu.com.cn/problem/P5479) · 省选/NOI−
- [P6540 [COCI 2013/2014 #1] SLASTIČAR](https://www.luogu.com.cn/problem/P6540) · 省选/NOI−
- [P7409 SvT](https://www.luogu.com.cn/problem/P7409) · 省选/NOI−
- [P9482 [NOI2023] 字符串](https://www.luogu.com.cn/problem/P9482) · 省选/NOI−
- [P4094 [HEOI2016/TJOI2016] 字符串](https://www.luogu.com.cn/problem/P4094) · NOI/NOI+/CTSC
- [P5115 Check,Check,Check one two!](https://www.luogu.com.cn/problem/P5115) · NOI/NOI+/CTSC
- [P7361 「JZOI-1」拜神](https://www.luogu.com.cn/problem/P7361) · NOI/NOI+/CTSC
- [P8368 [LNOI2022] 串](https://www.luogu.com.cn/problem/P8368) · NOI/NOI+/CTSC
- [P6385 『MdOI R2』Little Goth](https://www.luogu.com.cn/problem/P6385) · NOI/NOI+/CTSC

**后缀自动机**（20 题）

- [P1368 工艺](https://www.luogu.com.cn/problem/P1368) · 提高
- [P5231 [JSOI2012] 玄武密码](https://www.luogu.com.cn/problem/P5231) · 提高+/省选−
- [P2336 [SCOI2012] 喵星球上的点名](https://www.luogu.com.cn/problem/P2336) · 省选/NOI−
- [P3181 [HAOI2016] 找相同字符](https://www.luogu.com.cn/problem/P3181) · 省选/NOI−
- [P3804 【模板】后缀自动机（SAM）](https://www.luogu.com.cn/problem/P3804) · 省选/NOI−
- [P4081 [USACO17DEC] Standing Out from the Herd P](https://www.luogu.com.cn/problem/P4081) · 省选/NOI−
- [P4465 [国家集训队] JZPSTR](https://www.luogu.com.cn/problem/P4465) · 省选/NOI−
- [P5555 秩序魔咒](https://www.luogu.com.cn/problem/P5555) · 省选/NOI−
- [P6139 【模板】广义后缀自动机（广义 SAM）](https://www.luogu.com.cn/problem/P6139) · 省选/NOI−
- [P6793 [SNOI2020] 字符串](https://www.luogu.com.cn/problem/P6793) · 省选/NOI−
- [P9523 [JOIST 2022] 复制粘贴 3 / Copy and Paste 3](https://www.luogu.com.cn/problem/P9523) · 省选/NOI−
- [P10420 [蓝桥杯 2023 国 A] 子串](https://www.luogu.com.cn/problem/P10420) · 省选/NOI−
- [P12962 [GCJ Farewell Round #4] Genetic Sequences](https://www.luogu.com.cn/problem/P12962) · 省选/NOI−
- [P4022 [CTSC2012] 熟悉的文章](https://www.luogu.com.cn/problem/P4022) · NOI/NOI+/CTSC
- [P4384 [八省联考 2018] 制胡窜](https://www.luogu.com.cn/problem/P4384) · NOI/NOI+/CTSC
- [P5576 [CmdOI2019] 口头禅](https://www.luogu.com.cn/problem/P5576) · NOI/NOI+/CTSC
- [P6292 区间本质不同子串个数](https://www.luogu.com.cn/problem/P6292) · NOI/NOI+/CTSC
- [P7982 [JRKSJ R3] 琴琴的树](https://www.luogu.com.cn/problem/P7982) · NOI/NOI+/CTSC
- [P8947 「RiOI-1」Angels & Demons](https://www.luogu.com.cn/problem/P8947) · NOI/NOI+/CTSC
- [P11823 [湖北省选模拟 2025] 最后的台词 / lines](https://www.luogu.com.cn/problem/P11823) · NOI/NOI+/CTSC

#### 集合与优先结构

**并查集（基础）**（20 题）

- [P1536 村村通](https://www.luogu.com.cn/problem/P1536) · 普及−
- [P1111 修复公路](https://www.luogu.com.cn/problem/P1111) · 普及
- [P1289 磁盘碎片整理](https://www.luogu.com.cn/problem/P1289) · 普及
- [P1396 营救](https://www.luogu.com.cn/problem/P1396) · 普及
- [P1546 [USACO3.1] 最短网络 Agri-Net](https://www.luogu.com.cn/problem/P1546) · 普及
- [P1550 [USACO08OCT] Watering Hole G](https://www.luogu.com.cn/problem/P1550) · 普及
- [P1661 扩散](https://www.luogu.com.cn/problem/P1661) · 普及
- [P1682 过家家](https://www.luogu.com.cn/problem/P1682) · 普及
- [P1840 Color the Axis](https://www.luogu.com.cn/problem/P1840) · 普及
- [P2078 朋友](https://www.luogu.com.cn/problem/P2078) · 普及
- [P2256 一中校运会之百米跑](https://www.luogu.com.cn/problem/P2256) · 普及
- [P1196 [NOI2002] 银河英雄传说](https://www.luogu.com.cn/problem/P1196) · 普及+/提高−
- [P1198 [JSOI2008] 最大数](https://www.luogu.com.cn/problem/P1198) · 普及+/提高−
- [P1347 [ECNA 2001] 排序](https://www.luogu.com.cn/problem/P1347) · 普及+/提高−
- [P1621 集合](https://www.luogu.com.cn/problem/P1621) · 普及+/提高−
- [P1892 [BalticOI 2003] 团伙 (Day 2)](https://www.luogu.com.cn/problem/P1892) · 普及+/提高−
- [P2024 [NOI2001] 食物链](https://www.luogu.com.cn/problem/P2024) · 普及+/提高−
- [P2195 HXY造公园](https://www.luogu.com.cn/problem/P2195) · 普及+/提高−
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高
- [P2266 爱的供养](https://www.luogu.com.cn/problem/P2266) · 提高

**并查集（扩展/带权）**（20 题）

- [P2097 资料分发 1](https://www.luogu.com.cn/problem/P2097) · 普及−
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P1195 口袋的天空](https://www.luogu.com.cn/problem/P1195) · 普及
- [P1455 搭配购买](https://www.luogu.com.cn/problem/P1455) · 普及
- [P1547 [USACO05MAR] Out of Hay S](https://www.luogu.com.cn/problem/P1547) · 普及
- [P1551 亲戚](https://www.luogu.com.cn/problem/P1551) · 普及
- [P1656 炸铁路](https://www.luogu.com.cn/problem/P1656) · 普及
- [P1669 [USACO04DEC] Bad Cowtractors S](https://www.luogu.com.cn/problem/P1669) · 普及
- [P1991 无线通讯网](https://www.luogu.com.cn/problem/P1991) · 普及
- [P2126 Mzc家中的男家丁](https://www.luogu.com.cn/problem/P2126) · 普及
- [P2170 选学霸](https://www.luogu.com.cn/problem/P2170) · 普及
- [P1127 词链](https://www.luogu.com.cn/problem/P1127) · 普及+/提高−
- [P1333 瑞瑞的木棍](https://www.luogu.com.cn/problem/P1333) · 普及+/提高−
- [P1363 幻象迷宫](https://www.luogu.com.cn/problem/P1363) · 普及+/提高−
- [P1525 [NOIP 2010 提高组] 关押罪犯](https://www.luogu.com.cn/problem/P1525) · 普及+/提高−
- [P1640 [SCOI2010] 连续攻击游戏](https://www.luogu.com.cn/problem/P1640) · 普及+/提高−
- [P1993 小 K 的农场](https://www.luogu.com.cn/problem/P1993) · 普及+/提高−
- [P2294 [HNOI2005] 狡猾的商人](https://www.luogu.com.cn/problem/P2294) · 普及+/提高−
- [P1524 十字绣](https://www.luogu.com.cn/problem/P1524) · 提高
- [P1967 [NOIP 2013 提高组] 货车运输](https://www.luogu.com.cn/problem/P1967) · 提高

**堆（基础）**（20 题）

- [P1165 日志分析](https://www.luogu.com.cn/problem/P1165) · 普及−
- [P1090 [NOIP 2004 提高组] 合并果子](https://www.luogu.com.cn/problem/P1090) · 普及
- [B2168 【模板】哈夫曼编码](https://www.luogu.com.cn/problem/B2168) · 普及
- [P8755 [蓝桥杯 2021 省 AB2] 负载均衡](https://www.luogu.com.cn/problem/P8755) · 普及
- [P1944 最长括号匹配](https://www.luogu.com.cn/problem/P1944) · 普及
- [P1717 钓鱼](https://www.luogu.com.cn/problem/P1717) · 普及+/提高−
- [P7371 [COCI 2018/2019 #4] Kisik](https://www.luogu.com.cn/problem/P7371) · 普及+/提高−
- [P10277 [USACO24OPEN] Bessie's Interview S](https://www.luogu.com.cn/problem/P10277) · 普及+/提高−
- [P12258 [蓝桥杯 2024 国 Java B] 背包问题](https://www.luogu.com.cn/problem/P12258) · 普及+/提高−
- [P1392 取数](https://www.luogu.com.cn/problem/P1392) · 提高
- [P3466 [POI 2008] KLO-Building blocks](https://www.luogu.com.cn/problem/P3466) · 提高
- [P10381 「HOI R1」杂赛选比](https://www.luogu.com.cn/problem/P10381) · 提高
- [P2209 [USACO13OPEN] Fuel Economy S](https://www.luogu.com.cn/problem/P2209) · 提高
- [P3697 开心派对小火车](https://www.luogu.com.cn/problem/P3697) · 提高
- [P3045 [USACO12FEB] Cow Coupons G](https://www.luogu.com.cn/problem/P3045) · 提高+/省选−
- [P3644 [APIO2015] 巴邻旁之桥](https://www.luogu.com.cn/problem/P3644) · 省选/NOI−
- [P7476 「C.E.L.U-02」苦涩](https://www.luogu.com.cn/problem/P7476) · 省选/NOI−
- [P4370 [Code+#4] 组合数问题2](https://www.luogu.com.cn/problem/P4370) · 省选/NOI−
- [P8861 线段](https://www.luogu.com.cn/problem/P8861) · NOI/NOI+/CTSC
- [P4153 [WC2015] k 小割](https://www.luogu.com.cn/problem/P4153) · NOI/NOI+/CTSC

**堆（扩展应用）**（20 题）

- [P3887 [GDOI2014] 世界杯](https://www.luogu.com.cn/problem/P3887) · 普及−
- [P1323 删数问题](https://www.luogu.com.cn/problem/P1323) · 普及
- [P2058 [NOIP 2016 普及组] 海港](https://www.luogu.com.cn/problem/P2058) · 普及
- [P3093 [USACO13DEC] Milk Scheduling S](https://www.luogu.com.cn/problem/P3093) · 普及
- [P4058 [Code+#1] 木材](https://www.luogu.com.cn/problem/P4058) · 普及
- [P2161 [SHOI2009] 会场预约](https://www.luogu.com.cn/problem/P2161) · 普及+/提高−
- [P3377 【模板】可并堆 1](https://www.luogu.com.cn/problem/P3377) · 提高
- [P1382 楼房](https://www.luogu.com.cn/problem/P1382) · 提高
- [P1954 [NOI2010] 航空管制](https://www.luogu.com.cn/problem/P1954) · 提高
- [P2672 [NOIP 2015 普及组] 推销员](https://www.luogu.com.cn/problem/P2672) · 提高
- [P3963 [TJOI2013] 奖学金](https://www.luogu.com.cn/problem/P3963) · 提高
- [P4064 [JXOI2017] 加法](https://www.luogu.com.cn/problem/P4064) · 提高
- [P4971 断罪者](https://www.luogu.com.cn/problem/P4971) · 提高+/省选−
- [P3273 [SCOI2011] 棘手的操作](https://www.luogu.com.cn/problem/P3273) · 省选/NOI−
- [P8316 [CQOI2016] 伪光滑数 加强版](https://www.luogu.com.cn/problem/P8316) · 省选/NOI−
- [P10759 [BalticOI 2024] Jobs](https://www.luogu.com.cn/problem/P10759) · 省选/NOI−
- [P4404 [JSOI2010] 缓存交换](https://www.luogu.com.cn/problem/P4404) · 省选/NOI−
- [P3642 [APIO2016] 烟花表演](https://www.luogu.com.cn/problem/P3642) · NOI/NOI+/CTSC
- [P9962 [THUPC 2024 初赛] 一棵树](https://www.luogu.com.cn/problem/P9962) · NOI/NOI+/CTSC
- [P3766 核心密码B](https://www.luogu.com.cn/problem/P3766) · NOI/NOI+/CTSC

#### 树形与区间结构

**树状数组**（20 题）

- [P1168 中位数](https://www.luogu.com.cn/problem/P1168) · 普及
- [P1714 切蛋糕](https://www.luogu.com.cn/problem/P1714) · 普及
- [P2782 友好城市](https://www.luogu.com.cn/problem/P2782) · 普及
- [P1531 I Hate It](https://www.luogu.com.cn/problem/P1531) · 普及+/提高−
- [P1787 [入门赛 #22] 非众数 Hard Version](https://www.luogu.com.cn/problem/P1787) · 普及+/提高−
- [P2068 统计和](https://www.luogu.com.cn/problem/P2068) · 普及+/提高−
- [P2184 贪婪大陆](https://www.luogu.com.cn/problem/P2184) · 普及+/提高−
- [P2344 [USACO11FEB] Generic Cow Protests G](https://www.luogu.com.cn/problem/P2344) · 普及+/提高−
- [P2357 守墓人](https://www.luogu.com.cn/problem/P2357) · 普及+/提高−
- [P2717 寒假作业](https://www.luogu.com.cn/problem/P2717) · 普及+/提高−
- [P1728 [PA 2014] Parking](https://www.luogu.com.cn/problem/P1728) · 提高
- [P1972 [SDOI2009] HH 的项链](https://www.luogu.com.cn/problem/P1972) · 提高
- [P2122 还教室](https://www.luogu.com.cn/problem/P2122) · 提高
- [P2263 命运的彼方](https://www.luogu.com.cn/problem/P2263) · 提高
- [P2667 [TJOI2012] 防御](https://www.luogu.com.cn/problem/P2667) · 提高
- [P2154 [SDOI2009] 虔诚的墓主人](https://www.luogu.com.cn/problem/P2154) · 提高+/省选−
- [P2076 曼哈顿距离最小生成树](https://www.luogu.com.cn/problem/P2076) · 省选/NOI−
- [P2414 [NOI2011] 阿狸的打字机](https://www.luogu.com.cn/problem/P2414) · 省选/NOI−
- [P2487 [SDOI2011] 拦截导弹](https://www.luogu.com.cn/problem/P2487) · 省选/NOI−
- [P2075 区间 LIS](https://www.luogu.com.cn/problem/P2075) · NOI/NOI+/CTSC

**线段树（一维）**（20 题）

- [P1204 [USACO1.2] 挤牛奶 Milking Cows](https://www.luogu.com.cn/problem/P1204) · 普及−
- [P1801 黑匣子](https://www.luogu.com.cn/problem/P1801) · 普及
- [P2023 [AHOI2009] 维护序列](https://www.luogu.com.cn/problem/P2023) · 普及+/提高−
- [P1486 [NOI2004] 郁闷的出纳员](https://www.luogu.com.cn/problem/P1486) · 提高
- [P1399 [NOI2013] 快餐店](https://www.luogu.com.cn/problem/P1399) · 提高+/省选−
- [P4097 【模板】李超线段树 / [HEOI2013] Segment](https://www.luogu.com.cn/problem/P4097) · 提高+/省选−
- [P10980 任务安排 4.1](https://www.luogu.com.cn/problem/P10980) · 提高+/省选−
- [P13963 [ICPC 2023 Nanjing R] 接雨水](https://www.luogu.com.cn/problem/P13963) · 提高+/省选−
- [P2056 [ZJOI2007] 捉迷藏](https://www.luogu.com.cn/problem/P2056) · 省选/NOI−
- [P4069 [SDOI2016] 游戏](https://www.luogu.com.cn/problem/P4069) · 省选/NOI−
- [P8726 [蓝桥杯 2020 省 AB3] 旅行家](https://www.luogu.com.cn/problem/P8726) · 省选/NOI−
- [P11896 「LAOI-9」此方的座位](https://www.luogu.com.cn/problem/P11896) · 省选/NOI−
- [P14019 [ICPC 2024 Nanjing R] 地铁](https://www.luogu.com.cn/problem/P14019) · 省选/NOI−
- [P15911 [TOPC 2024] Game of Rounding](https://www.luogu.com.cn/problem/P15911) · 省选/NOI−
- [P9631 [ICPC 2020 Nanjing R] Just Another Game of Stones](https://www.luogu.com.cn/problem/P9631) · 省选/NOI−
- [P11318 [RMI 2021] 奇树 / Weirdtree](https://www.luogu.com.cn/problem/P11318) · 省选/NOI−
- [P16698 [CSPro 29] 施肥](https://www.luogu.com.cn/problem/P16698) · 省选/NOI−
- [P7564 [JOISC 2021] ボディーガード (Day3)](https://www.luogu.com.cn/problem/P7564) · NOI/NOI+/CTSC
- [P12569 [UOI 2023] An Array and Partial Sums](https://www.luogu.com.cn/problem/P12569) · NOI/NOI+/CTSC
- [P15325 【MX-X24-T6】「RiOI-7」Stardust:RAY](https://www.luogu.com.cn/problem/P15325) · NOI/NOI+/CTSC

**线段树（二维）**（20 题）

- [P3755 [CQOI2017] 老 C 的任务](https://www.luogu.com.cn/problem/P3755) · 普及+/提高−
- [P11503 [NordicOI 2018] Nordic Camping](https://www.luogu.com.cn/problem/P11503) · 提高
- [P1903 【模板】带修莫队 / [国家集训队] 数颜色 / 维护队列](https://www.luogu.com.cn/problem/P1903) · 提高+/省选−
- [P3157 [CQOI2011] 动态逆序对](https://www.luogu.com.cn/problem/P3157) · 提高+/省选−
- [P3810 【模板】三维偏序 / 陌上花开](https://www.luogu.com.cn/problem/P3810) · 提高+/省选−
- [P4585 [FJOI2015] 火星商店问题](https://www.luogu.com.cn/problem/P4585) · 提高+/省选−
- [P3248 [HNOI2016] 树](https://www.luogu.com.cn/problem/P3248) · 省选/NOI−
- [P3759 [TJOI2017] 不勤劳的图书管理员](https://www.luogu.com.cn/problem/P3759) · 省选/NOI−
- [P4093 [HEOI2016/TJOI2016] 序列](https://www.luogu.com.cn/problem/P4093) · 省选/NOI−
- [P4587 [FJOI2016] 神秘数](https://www.luogu.com.cn/problem/P4587) · 省选/NOI−
- [P5168 xtq玩魔塔](https://www.luogu.com.cn/problem/P5168) · 省选/NOI−
- [P7475 「C.E.L.U-02」简易输入法](https://www.luogu.com.cn/problem/P7475) · 省选/NOI−
- [P8696 [蓝桥杯 2019 国 A] 分考场](https://www.luogu.com.cn/problem/P8696) · 省选/NOI−
- [P11348 [KTSC 2023 R2] 团队建设](https://www.luogu.com.cn/problem/P11348) · 省选/NOI−
- [P13084 [NOISG 2017] I want to be the very best too! / 宝可梦大师](https://www.luogu.com.cn/problem/P13084) · 省选/NOI−
- [P17704 [ICPC 2019 Nanjing R] Paper Grading](https://www.luogu.com.cn/problem/P17704) · 省选/NOI−
- [P5511 决战](https://www.luogu.com.cn/problem/P5511) · NOI/NOI+/CTSC
- [P8415 [THUPC 2022 决赛] pmrmscxip](https://www.luogu.com.cn/problem/P8415) · NOI/NOI+/CTSC
- [P12460 [JOI2025 预选赛 R2] 冲突 / Collision](https://www.luogu.com.cn/problem/P12460) · NOI/NOI+/CTSC
- [P17144 [NOI 2026] 木棉](https://www.luogu.com.cn/problem/P17144) · NOI/NOI+/CTSC

**可持久化数据结构**（20 题）

- [P5826 【模板】子序列自动机](https://www.luogu.com.cn/problem/P5826) · 普及
- [P13767 [CERC 2021] Fishing](https://www.luogu.com.cn/problem/P13767) · 提高
- [P5677 [GZOI2017] 配对统计](https://www.luogu.com.cn/problem/P5677) · 提高
- [P3293 [SCOI2016] 美味](https://www.luogu.com.cn/problem/P3293) · 提高+/省选−
- [P3834 【模板】可持久化线段树 2（静态区间第 k 小）](https://www.luogu.com.cn/problem/P3834) · 提高+/省选−
- [P6166 [IOI 2012] scrivener](https://www.luogu.com.cn/problem/P6166) · 提高+/省选−
- [P3224 [HNOI2012] 永无乡](https://www.luogu.com.cn/problem/P3224) · 提高+/省选−
- [P4755 Beautiful Pair](https://www.luogu.com.cn/problem/P4755) · 提高+/省选−
- [P4319 变化的道路](https://www.luogu.com.cn/problem/P4319) · 省选/NOI−
- [P5346 【XR-1】柯南家族](https://www.luogu.com.cn/problem/P5346) · 省选/NOI−
- [P6177 【模板】树分块 / Count on a tree II](https://www.luogu.com.cn/problem/P6177) · 省选/NOI−
- [P9261 [PA 2022] Płótno](https://www.luogu.com.cn/problem/P9261) · 省选/NOI−
- [P14528 [BYOI R1] 雨后屋檐](https://www.luogu.com.cn/problem/P14528) · 省选/NOI−
- [P17131 [ICPC 2025 Shanghai R] No more regrets](https://www.luogu.com.cn/problem/P17131) · 省选/NOI−
- [P3241 [HNOI2015] 开店](https://www.luogu.com.cn/problem/P3241) · 省选/NOI−
- [P4559 [JSOI2018] 列队](https://www.luogu.com.cn/problem/P4559) · 省选/NOI−
- [P5892 [IOI 2014] holiday 假期](https://www.luogu.com.cn/problem/P5892) · 省选/NOI−
- [P6794 [SNOI2020] 水池](https://www.luogu.com.cn/problem/P6794) · NOI/NOI+/CTSC
- [P3776 [APIO2017] 斑斓之地](https://www.luogu.com.cn/problem/P3776) · NOI/NOI+/CTSC
- [P5861 [IOI 2015] teams](https://www.luogu.com.cn/problem/P5861) · NOI/NOI+/CTSC

**平衡树（Treap / Splay）**（20 题）

- [P1110 [ZJOI2007] 报表统计](https://www.luogu.com.cn/problem/P1110) · 普及
- [P2786 英语1（eng1）- 英语作文](https://www.luogu.com.cn/problem/P2786) · 普及
- [P2202 [USACO13JAN] Square Overlap S](https://www.luogu.com.cn/problem/P2202) · 提高
- [P3201 [HNOI2009] 梦幻布丁](https://www.luogu.com.cn/problem/P3201) · 提高
- [P1552 [APIO2012] 派遣](https://www.luogu.com.cn/problem/P1552) · 提高+/省选−
- [P2486 [SDOI2011] 染色](https://www.luogu.com.cn/problem/P2486) · 提高+/省选−
- [P2596 [ZJOI2006] 书架](https://www.luogu.com.cn/problem/P2596) · 提高+/省选−
- [P3203 [HNOI2010] 弹飞绵羊](https://www.luogu.com.cn/problem/P3203) · 提高+/省选−
- [P3369 【模板】普通平衡树](https://www.luogu.com.cn/problem/P3369) · 提高+/省选−
- [P3391 【模板】文艺平衡树](https://www.luogu.com.cn/problem/P3391) · 提高+/省选−
- [P2087 GTY的人类基因组计划2](https://www.luogu.com.cn/problem/P2087) · 省选/NOI−
- [P2166 Gty的超级妹子树【数据疑似有误】](https://www.luogu.com.cn/problem/P2166) · 省选/NOI−
- [P2521 [HAOI2011] 防线修建](https://www.luogu.com.cn/problem/P2521) · 省选/NOI−
- [P2710 数列](https://www.luogu.com.cn/problem/P2710) · 省选/NOI−
- [P3081 [USACO13MAR] Hill Walk G](https://www.luogu.com.cn/problem/P3081) · 省选/NOI−
- [P3103 [USACO14FEB] Airplane Boarding G](https://www.luogu.com.cn/problem/P3103) · 省选/NOI−
- [P3215 [HNOI2011] 括号修复 / [JSOI2011] 括号序列](https://www.luogu.com.cn/problem/P3215) · 省选/NOI−
- [P3268 [JLOI2016] 圆的异或并](https://www.luogu.com.cn/problem/P3268) · 省选/NOI−
- [P3238 [HNOI2014] 道路堵塞](https://www.luogu.com.cn/problem/P3238) · NOI/NOI+/CTSC
- [P3276 [SCOI2011] 镜像拆分](https://www.luogu.com.cn/problem/P3276) · NOI/NOI+/CTSC

**树套树**（20 题）

- [P6514 [QkOI#R1] Quark and Strings](https://www.luogu.com.cn/problem/P6514) · 提高
- [P14080 [GESP202509 八级] 最小生成树](https://www.luogu.com.cn/problem/P14080) · 提高
- [P2617 Dynamic Rankings](https://www.luogu.com.cn/problem/P2617) · 提高+/省选−
- [P3332 [ZJOI2013] K 大数查询](https://www.luogu.com.cn/problem/P3332) · 提高+/省选−
- [P3380 【模板】树套树](https://www.luogu.com.cn/problem/P3380) · 提高+/省选−
- [P3242 [HNOI2015] 接水果](https://www.luogu.com.cn/problem/P3242) · 省选/NOI−
- [P3578 [POI 2014] LAM-Solar lamps](https://www.luogu.com.cn/problem/P3578) · 省选/NOI−
- [P4088 [USACO18FEB] Slingshot P](https://www.luogu.com.cn/problem/P4088) · 省选/NOI−
- [P4175 [CTSC2008] 网络管理](https://www.luogu.com.cn/problem/P4175) · 省选/NOI−
- [P4592 [TJOI2018] 异或](https://www.luogu.com.cn/problem/P4592) · 省选/NOI−
- [P4690 [Ynoi Easy Round 2016] 镜中的昆虫](https://www.luogu.com.cn/problem/P4690) · 省选/NOI−
- [P5445 [APIO2019] 路灯](https://www.luogu.com.cn/problem/P5445) · 省选/NOI−
- [P7825 「RdOI R3」VSQ](https://www.luogu.com.cn/problem/P7825) · 省选/NOI−
- [P10633 BZOJ2989 数列/BZOJ4170 极光](https://www.luogu.com.cn/problem/P10633) · 省选/NOI−
- [P12685 [国家集训队] 排队 加强版](https://www.luogu.com.cn/problem/P12685) · 省选/NOI−
- [P4527 [CTSC2008] 奥运抽奖](https://www.luogu.com.cn/problem/P4527) · NOI/NOI+/CTSC
- [P4848 崂山白花蛇草水](https://www.luogu.com.cn/problem/P4848) · NOI/NOI+/CTSC
- [P6749 『MdOI R3』Yoshino](https://www.luogu.com.cn/problem/P6749) · NOI/NOI+/CTSC
- [P10151 [Ynoi1999] SMV CC-64“蝰蛇”](https://www.luogu.com.cn/problem/P10151) · NOI/NOI+/CTSC
- [P13664 「TPOI-5C」mαtrixing ωiθ μ](https://www.luogu.com.cn/problem/P13664) · NOI/NOI+/CTSC

**树链剖分**（20 题）

- [P3128 [USACO15DEC] Max Flow P](https://www.luogu.com.cn/problem/P3128) · 普及+/提高−
- [P3398 仓鼠找 sugar](https://www.luogu.com.cn/problem/P3398) · 普及+/提高−
- [P2982 [USACO10FEB] Slowing down G](https://www.luogu.com.cn/problem/P2982) · 提高
- [P1505 [国家集训队] 旅游](https://www.luogu.com.cn/problem/P1505) · 提高+/省选−
- [P2934 [USACO09JAN] Safe Travel G](https://www.luogu.com.cn/problem/P2934) · 提高+/省选−
- [P3178 [HAOI2015] 树上操作](https://www.luogu.com.cn/problem/P3178) · 提高+/省选−
- [P3384 【模板】重链剖分 / 树链剖分](https://www.luogu.com.cn/problem/P3384) · 提高+/省选−
- [P3676 小清新数据结构题](https://www.luogu.com.cn/problem/P3676) · 提高+/省选−
- [P3833 [SHOI2012] 魔法树](https://www.luogu.com.cn/problem/P3833) · 提高+/省选−
- [P3950 部落冲突](https://www.luogu.com.cn/problem/P3950) · 提高+/省选−
- [P4116 Qtree3](https://www.luogu.com.cn/problem/P4116) · 提高+/省选−
- [P1084 [NOIP 2012 提高组] 疫情控制](https://www.luogu.com.cn/problem/P1084) · 省选/NOI−
- [P2542 [AHOI2005] 航线规划](https://www.luogu.com.cn/problem/P2542) · 省选/NOI−
- [P3250 [HNOI2016] 网络](https://www.luogu.com.cn/problem/P3250) · 省选/NOI−
- [P3603 雪辉](https://www.luogu.com.cn/problem/P3603) · 省选/NOI−
- [P3703 [SDOI2017] 树点涂色](https://www.luogu.com.cn/problem/P3703) · 省选/NOI−
- [P3979 遥远的国度](https://www.luogu.com.cn/problem/P3979) · 省选/NOI−
- [P4004 [清华集训 2017] Hello world!](https://www.luogu.com.cn/problem/P4004) · 省选/NOI−
- [P4211 [LNOI2014] LCA](https://www.luogu.com.cn/problem/P4211) · 省选/NOI−
- [P3781 [SDOI2017] 切树游戏](https://www.luogu.com.cn/problem/P3781) · NOI/NOI+/CTSC

**动态树**（20 题）

- [P4271 [USACO18FEB] New Barns P](https://www.luogu.com.cn/problem/P4271) · 普及+/提高−
- [P3401 洛谷树](https://www.luogu.com.cn/problem/P3401) · 提高+/省选−
- [P5227 [AHOI2013] 连通图](https://www.luogu.com.cn/problem/P5227) · 提高+/省选−
- [P1501 [国家集训队] Tree II](https://www.luogu.com.cn/problem/P1501) · 省选/NOI−
- [P2147 [SDOI2008] 洞穴勘测](https://www.luogu.com.cn/problem/P2147) · 省选/NOI−
- [P3206 [HNOI2010] 城市建设](https://www.luogu.com.cn/problem/P3206) · 省选/NOI−
- [P3690 【模板】动态树（LCT）](https://www.luogu.com.cn/problem/P3690) · 省选/NOI−
- [P3976 [TJOI2015] 旅游](https://www.luogu.com.cn/problem/P3976) · 省选/NOI−
- [P4219 [BJOI2014] 大融合](https://www.luogu.com.cn/problem/P4219) · 省选/NOI−
- [P4234 最小差值生成树](https://www.luogu.com.cn/problem/P4234) · 省选/NOI−
- [P4312 [COI 2009] OTOCI](https://www.luogu.com.cn/problem/P4312) · 省选/NOI−
- [P4695 [PA 2017] Banany](https://www.luogu.com.cn/problem/P4695) · 省选/NOI−
- [P5305 [GXOI/GZOI2019] 旧词](https://www.luogu.com.cn/problem/P5305) · 省选/NOI−
- [P5385 [Cnoi2019] 须臾幻境](https://www.luogu.com.cn/problem/P5385) · 省选/NOI−
- [P5622 [DBOI2019] 巫女的职责](https://www.luogu.com.cn/problem/P5622) · 省选/NOI−
- [P6329 【模板】点分树 / 震波](https://www.luogu.com.cn/problem/P6329) · 省选/NOI−
- [P10603 BZOJ4372 烁烁的游戏](https://www.luogu.com.cn/problem/P10603) · 省选/NOI−
- [P4338 [ZJOI2018] 历史](https://www.luogu.com.cn/problem/P4338) · NOI/NOI+/CTSC
- [P5529 [Ynoi2012] 梦断 SCOI2017](https://www.luogu.com.cn/problem/P5529) · NOI/NOI+/CTSC
- [P6107 [Ynoi2010] Worst Case Top Tree](https://www.luogu.com.cn/problem/P6107) · NOI/NOI+/CTSC

**左偏树**（20 题）

- [P1456 Monkey King](https://www.luogu.com.cn/problem/P1456) · 提高
- [P2713 罗马游戏](https://www.luogu.com.cn/problem/P2713) · 提高
- [P10641 BZOJ3252 攻略](https://www.luogu.com.cn/problem/P10641) · 提高
- [P11266 【模板】可并堆 2](https://www.luogu.com.cn/problem/P11266) · 提高
- [P3377 【模板】可并堆 1](https://www.luogu.com.cn/problem/P3377) · 提高
- [P1552 [APIO2012] 派遣](https://www.luogu.com.cn/problem/P1552) · 提高+/省选−
- [P3261 [JLOI2015] 城池攻占](https://www.luogu.com.cn/problem/P3261) · 省选/NOI−
- [P4331 [BalticOI 2004] Sequence (Day1)](https://www.luogu.com.cn/problem/P4331) · 省选/NOI−
- [P4359 [CQOI2016] 伪光滑数](https://www.luogu.com.cn/problem/P4359) · 省选/NOI−
- [P7130 「RdOI R1」平衡常数(balance)](https://www.luogu.com.cn/problem/P7130) · 省选/NOI−
- [P8393 [BalticOI 2022] Stranded Far From Home (Day2)](https://www.luogu.com.cn/problem/P8393) · 省选/NOI−
- [P10283 [USACO24OPEN] Identity Theft P](https://www.luogu.com.cn/problem/P10283) · 省选/NOI−
- [P11820 [PA 2015] 健身房 / Siłownia](https://www.luogu.com.cn/problem/P11820) · 省选/NOI−
- [P1753 矩阵链排序问题](https://www.luogu.com.cn/problem/P1753) · NOI/NOI+/CTSC
- [P2483 【模板】k 短路 / [SDOI2010] 魔法猪学院](https://www.luogu.com.cn/problem/P2483) · NOI/NOI+/CTSC
- [P6943 [ICPC 2018 WF] Conquer The World](https://www.luogu.com.cn/problem/P6943) · NOI/NOI+/CTSC
- [P8950 [YsOI2022] 道路修建](https://www.luogu.com.cn/problem/P8950) · NOI/NOI+/CTSC
- [P9341 [JOIST 2023] 警卫 / Security Guard](https://www.luogu.com.cn/problem/P9341) · NOI/NOI+/CTSC
- [P14964  [LBA-OI R2 C] 可比豆出道计划](https://www.luogu.com.cn/problem/P14964) · NOI/NOI+/CTSC
- [P18207 [ICPC 2026 Yokohama R] Wiping Out Monsters](https://www.luogu.com.cn/problem/P18207) · NOI/NOI+/CTSC

**点分治与点分树**（20 题）

- [P2634 [国家集训队] 聪聪可可](https://www.luogu.com.cn/problem/P2634) · 普及+/提高−
- [P7310 [COCI 2018/2019 #2] Deblo](https://www.luogu.com.cn/problem/P7310) · 普及+/提高−
- [P4178 Tree](https://www.luogu.com.cn/problem/P4178) · 提高+/省选−
- [P8973 『GROI-R1』 继续深潜，为了同一个梦想](https://www.luogu.com.cn/problem/P8973) · 提高+/省选−
- [P2993 [FJOI2014] 最短路径树问题](https://www.luogu.com.cn/problem/P2993) · 省选/NOI−
- [P3292 [SCOI2016] 幸运数字](https://www.luogu.com.cn/problem/P3292) · 省选/NOI−
- [P3714 [BJOI2017] 树的难题](https://www.luogu.com.cn/problem/P3714) · 省选/NOI−
- [P4115 Qtree4](https://www.luogu.com.cn/problem/P4115) · 省选/NOI−
- [P4292 [WC2010] 重建计划](https://www.luogu.com.cn/problem/P4292) · 省选/NOI−
- [P5306 [COCI 2018/2019 #5] Transport](https://www.luogu.com.cn/problem/P5306) · 省选/NOI−
- [P6074 最小路径](https://www.luogu.com.cn/problem/P6074) · 省选/NOI−
- [P6556 The Forest](https://www.luogu.com.cn/problem/P6556) · 省选/NOI−
- [P6845 [CEOI 2019] Dynamic Diameter](https://www.luogu.com.cn/problem/P6845) · 省选/NOI−
- [P10604 BZOJ4317 Atm 的树](https://www.luogu.com.cn/problem/P10604) · 省选/NOI−
- [P4220 [WC2018] 通道](https://www.luogu.com.cn/problem/P4220) · NOI/NOI+/CTSC
- [P5311 [Ynoi2011] 成都七中](https://www.luogu.com.cn/problem/P5311) · NOI/NOI+/CTSC
- [P5526 [Ynoi2012] 惊惶的 SCOI2016](https://www.luogu.com.cn/problem/P5526) · NOI/NOI+/CTSC
- [P6670 [清华集训 2016] 汽水](https://www.luogu.com.cn/problem/P6670) · NOI/NOI+/CTSC
- [P9260 [PA 2022] Miny](https://www.luogu.com.cn/problem/P9260) · NOI/NOI+/CTSC
- [P9983 [USACO23DEC] Cowntact Tracing P](https://www.luogu.com.cn/problem/P9983) · NOI/NOI+/CTSC

#### 分块与离线

**分块、块状链表**（20 题）

- [P2003 [CRCI2007-2008] PLATFORME 平板](https://www.luogu.com.cn/problem/P2003) · 普及−
- [P3932 浮游大陆的68号岛](https://www.luogu.com.cn/problem/P3932) · 普及+/提高−
- [P2391 白雪皑皑](https://www.luogu.com.cn/problem/P2391) · 普及+/提高−
- [P13983 数列分块入门 8](https://www.luogu.com.cn/problem/P13983) · 普及+/提高−
- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P4863 JerryC Loves Driving](https://www.luogu.com.cn/problem/P4863) · 提高
- [P11684 [Algo Beat Contest 001 F] Foolish Math Homework](https://www.luogu.com.cn/problem/P11684) · 提高
- [P13980 数列分块入门 5](https://www.luogu.com.cn/problem/P13980) · 提高
- [P3567 [POI 2014] KUR-Couriers](https://www.luogu.com.cn/problem/P3567) · 提高+/省选−
- [P2257 YY的GCD](https://www.luogu.com.cn/problem/P2257) · 提高+/省选−
- [P11534 [NOISG 2023 Finals] Inspections](https://www.luogu.com.cn/problem/P11534) · 提高+/省选−
- [P3247 [HNOI2016] 最小公倍数](https://www.luogu.com.cn/problem/P3247) · 省选/NOI−
- [P3327 [SDOI2015] 约数个数和](https://www.luogu.com.cn/problem/P3327) · 省选/NOI−
- [P10037 「FAOI-R2」霜雪千年](https://www.luogu.com.cn/problem/P10037) · 省选/NOI−
- [P14009 「florr IO Round 1」数字游戏](https://www.luogu.com.cn/problem/P14009) · 省选/NOI−
- [P8146 [JRKSJ R4] risrqnis](https://www.luogu.com.cn/problem/P8146) · 省选/NOI−
- [P13693 [CEOI 2025] Equal Mex](https://www.luogu.com.cn/problem/P13693) · 省选/NOI−
- [P3992 [BJOI2017] 开车](https://www.luogu.com.cn/problem/P3992) · NOI/NOI+/CTSC
- [P5066 [Ynoi Easy Round 2014] 人人本着正义之名](https://www.luogu.com.cn/problem/P5066) · NOI/NOI+/CTSC
- [P15945 [JOI Final 2026] 雨落三角 / Triangular Rainfall](https://www.luogu.com.cn/problem/P15945) · NOI/NOI+/CTSC

**莫队（基础）**（20 题）

- [P3901 数列找不同](https://www.luogu.com.cn/problem/P3901) · 普及+/提高−
- [P2709 【模板】莫队 / 小 B 的询问](https://www.luogu.com.cn/problem/P2709) · 提高
- [P3660 [USACO17FEB] Why Did the Cow Cross the Road III G](https://www.luogu.com.cn/problem/P3660) · 提高
- [P3709 大爷的字符串题](https://www.luogu.com.cn/problem/P3709) · 提高
- [P2590 [ZJOI2008] 树的统计](https://www.luogu.com.cn/problem/P2590) · 提高+/省选−
- [P4137 Rmq Problem / mex](https://www.luogu.com.cn/problem/P4137) · 提高+/省选−
- [P4867 Gty 的妹子序列](https://www.luogu.com.cn/problem/P4867) · 提高+/省选−
- [P5838 [USACO19DEC] Milk Visits G](https://www.luogu.com.cn/problem/P5838) · 提高+/省选−
- [P5906 【模板】回滚莫队&不删除莫队](https://www.luogu.com.cn/problem/P5906) · 提高+/省选−
- [P3674 小清新人渣的本愿](https://www.luogu.com.cn/problem/P3674) · 省选/NOI−
- [P4074 [WC2013] 糖果公园](https://www.luogu.com.cn/problem/P4074) · 省选/NOI−
- [P4688 [Ynoi Easy Round 2016] 掉进兔子洞](https://www.luogu.com.cn/problem/P4688) · 省选/NOI−
- [P4689 [Ynoi Easy Round 2016] 这是我自己的发明](https://www.luogu.com.cn/problem/P4689) · 省选/NOI−
- [P5047 [Ynoi2019 模拟赛] Yuno loves sqrt technology II](https://www.luogu.com.cn/problem/P5047) · 省选/NOI−
- [P5112 FZOUTSY](https://www.luogu.com.cn/problem/P5112) · 省选/NOI−
- [P5501 [LnOI2019] 来者不拒，去者不追](https://www.luogu.com.cn/problem/P5501) · 省选/NOI−
- [P4260 [Code+#3] 博弈论与概率统计](https://www.luogu.com.cn/problem/P4260) · NOI/NOI+/CTSC
- [P4618 [SDOI2018] 原题识别](https://www.luogu.com.cn/problem/P4618) · NOI/NOI+/CTSC
- [P5386 [Cnoi2019] 数字游戏](https://www.luogu.com.cn/problem/P5386) · NOI/NOI+/CTSC
- [P5669 [SDOI2018] 原题识别-改](https://www.luogu.com.cn/problem/P5669) · NOI/NOI+/CTSC

**莫队（带修改）**（20 题）

- [P1997 faebdc 的烦恼](https://www.luogu.com.cn/problem/P1997) · 普及+/提高−
- [P3901 数列找不同](https://www.luogu.com.cn/problem/P3901) · 普及+/提高−
- [P1494 [国家集训队] 小 Z 的袜子](https://www.luogu.com.cn/problem/P1494) · 提高
- [P2720 小A的礼物](https://www.luogu.com.cn/problem/P2720) · 提高
- [P4462 [CQOI2018] 异或序列](https://www.luogu.com.cn/problem/P4462) · 提高
- [P1533 可怜的狗狗](https://www.luogu.com.cn/problem/P1533) · 提高
- [P2709 【模板】莫队 / 小 B 的询问](https://www.luogu.com.cn/problem/P2709) · 提高
- [P3660 [USACO17FEB] Why Did the Cow Cross the Road III G](https://www.luogu.com.cn/problem/P3660) · 提高
- [P3245 [HNOI2016] 大数](https://www.luogu.com.cn/problem/P3245) · 提高+/省选−
- [P4396 [AHOI2013] 作业](https://www.luogu.com.cn/problem/P4396) · 提高+/省选−
- [P5268 [SNOI2017] 一个简单的询问](https://www.luogu.com.cn/problem/P5268) · 提高+/省选−
- [P3604 美好的每一天](https://www.luogu.com.cn/problem/P3604) · 省选/NOI−
- [P3730 曼哈顿交易](https://www.luogu.com.cn/problem/P3730) · 省选/NOI−
- [P4477 [BJWC2018] 基础匹配算法练习题](https://www.luogu.com.cn/problem/P4477) · 省选/NOI−
- [P4887 【模板】莫队二次离线 / 第十四分块(前体)](https://www.luogu.com.cn/problem/P4887) · 省选/NOI−
- [P5071 [Ynoi Easy Round 2015] 此时此刻的光辉](https://www.luogu.com.cn/problem/P5071) · 省选/NOI−
- [P5355 [Ynoi Easy Round 2017] 由乃的玉米田](https://www.luogu.com.cn/problem/P5355) · 省选/NOI−
- [P4240 毒瘤之神的考验](https://www.luogu.com.cn/problem/P4240) · NOI/NOI+/CTSC
- [P5313 [Ynoi2011] WBLT](https://www.luogu.com.cn/problem/P5313) · NOI/NOI+/CTSC
- [P5398 [Ynoi2018] GOSICK](https://www.luogu.com.cn/problem/P5398) · NOI/NOI+/CTSC

**CDQ 分治**（20 题）

- [P5094 [USACO04OPEN] MooFest G 加强版](https://www.luogu.com.cn/problem/P5094) · 普及+/提高−
- [P4514 上帝造题的七分钟](https://www.luogu.com.cn/problem/P4514) · 提高
- [P11265 【模板】静态区间半群查询](https://www.luogu.com.cn/problem/P11265) · 提高
- [P3658 [USACO17FEB] Why Did the Cow Cross the Road III P](https://www.luogu.com.cn/problem/P3658) · 提高+/省选−
- [P3684 [CERC2016] 机棚障碍 Hangar Hurdles](https://www.luogu.com.cn/problem/P3684) · 提高+/省选−
- [P7482 不条理狂诗曲](https://www.luogu.com.cn/problem/P7482) · 提高+/省选−
- [P3364 Cool loves touli](https://www.luogu.com.cn/problem/P3364) · 省选/NOI−
- [P4849 寻找宝藏](https://www.luogu.com.cn/problem/P4849) · 省选/NOI−
- [P6009 [USACO20JAN] Non-Decreasing Subsequences P](https://www.luogu.com.cn/problem/P6009) · 省选/NOI−
- [P7312 [COCI 2018/2019 #2] Sunčanje](https://www.luogu.com.cn/problem/P7312) · 省选/NOI−
- [P3527 [POI 2011] MET-Meteors](https://www.luogu.com.cn/problem/P3527) · 省选/NOI−
- [P5298 [PKUWC2018] Minimax](https://www.luogu.com.cn/problem/P5298) · 省选/NOI−
- [P9175 [COCI 2022/2023 #4] Mreža](https://www.luogu.com.cn/problem/P9175) · 省选/NOI−
- [P15005 [UOI 2019 II Stage] 幸福值](https://www.luogu.com.cn/problem/P15005) · 省选/NOI−
- [P11406 [RMI 2020] 零和 / Sum Zero](https://www.luogu.com.cn/problem/P11406) · 省选/NOI−
- [P5573 [CmdOI2019] 星际kfc篮球赛](https://www.luogu.com.cn/problem/P5573) · NOI/NOI+/CTSC
- [P7843 「C.E.L.U-03」布尔](https://www.luogu.com.cn/problem/P7843) · NOI/NOI+/CTSC
- [P6109 [Ynoi2009] rprmq1](https://www.luogu.com.cn/problem/P6109) · NOI/NOI+/CTSC
- [P14513 [NFLSPC #8] 追忆desuwa](https://www.luogu.com.cn/problem/P14513) · NOI/NOI+/CTSC
- [P17694 主旋律](https://www.luogu.com.cn/problem/P17694) · NOI/NOI+/CTSC

#### 其他高级结构

**Dancing Links**（6 题）

- [P1784 数独](https://www.luogu.com.cn/problem/P1784) · 普及
- [P10481 [SEERC 2005] Sudoku](https://www.luogu.com.cn/problem/P10481) · 普及+/提高−
- [P1074 [NOIP 2009 提高组] 靶形数独](https://www.luogu.com.cn/problem/P1074) · 提高
- [P10482 Sudoku 2](https://www.luogu.com.cn/problem/P10482) · 提高
- [P4205 [NOI2005] 智慧珠游戏](https://www.luogu.com.cn/problem/P4205) · 省选/NOI−
- [P4929 【模板】舞蹈链（DLX）](https://www.luogu.com.cn/problem/P4929) · 省选/NOI−

**仙人掌**（20 题）

- [P17461 [GESP202609 八级] 生成树计数](https://www.luogu.com.cn/problem/P17461) · 普及
- [P4129 [NEERC 2005 / SHOI2006] 仙人掌](https://www.luogu.com.cn/problem/P4129) · 提高
- [P5236 【模板】静态仙人掌](https://www.luogu.com.cn/problem/P5236) · 提高+/省选−
- [P10932 Freda的传呼机](https://www.luogu.com.cn/problem/P10932) · 提高+/省选−
- [P2478 [SDOI2010] 城市规划](https://www.luogu.com.cn/problem/P2478) · 省选/NOI−
- [P3180 [HAOI2016] 地图](https://www.luogu.com.cn/problem/P3180) · 省选/NOI−
- [P3687 [ZJOI2017] 仙人掌](https://www.luogu.com.cn/problem/P3687) · 省选/NOI−
- [P4244 [SHOI2008] 仙人掌图 II](https://www.luogu.com.cn/problem/P4244) · 省选/NOI−
- [P4649 [IOI 2007] training 训练路径 ](https://www.luogu.com.cn/problem/P4649) · 省选/NOI−
- [P6335 [COCI 2007/2008 #1] STAZA](https://www.luogu.com.cn/problem/P6335) · 省选/NOI−
- [P6618 岛屿 Island](https://www.luogu.com.cn/problem/P6618) · 省选/NOI−
- [P12902 [NERC 2020] Cactus Not Enough](https://www.luogu.com.cn/problem/P12902) · 省选/NOI−
- [P17641 [ICPC 2019 Yinchuan R] Toad's Travel](https://www.luogu.com.cn/problem/P17641) · 省选/NOI−
- [P9194 [USACO23OPEN] Triples of Cows P](https://www.luogu.com.cn/problem/P9194) · NOI/NOI+/CTSC
- [P11732 [集训队互测 2015] Tree and Sets](https://www.luogu.com.cn/problem/P11732) · NOI/NOI+/CTSC
- [P12094 [NERC2024] Cactus without Bridges](https://www.luogu.com.cn/problem/P12094) · NOI/NOI+/CTSC
- [P12403 [COI 2025] 象掌兽 / Lirili Larila](https://www.luogu.com.cn/problem/P12403) · NOI/NOI+/CTSC
- [P14487 [集训队互测 2018] 白云的旅行](https://www.luogu.com.cn/problem/P14487) · NOI/NOI+/CTSC
- [P16136 [ICPC 2018 NAIPC] Winter Festival](https://www.luogu.com.cn/problem/P16136) · NOI/NOI+/CTSC
- [P17724 [SCP-S 2026] 路短最 / path](https://www.luogu.com.cn/problem/P17724) · NOI/NOI+/CTSC

### 3 搜索与图论（775 题）

#### 搜索

**BFS：Flood Fill**（20 题）

- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及−
- [P1506 拯救 oibh 总部](https://www.luogu.com.cn/problem/P1506) · 普及−
- [P1699 [USACO19OPEN] Bucket Brigade B](https://www.luogu.com.cn/problem/P1699) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1189 [COI 2001] SEARCH](https://www.luogu.com.cn/problem/P1189) · 普及
- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P1346 [CHCI 2002 Regional Competition Juniors] 电车](https://www.luogu.com.cn/problem/P1346) · 普及
- [P1649 [USACO07OCT] Obstacle Course S](https://www.luogu.com.cn/problem/P1649) · 普及
- [P1735 字母迷宫](https://www.luogu.com.cn/problem/P1735) · 普及
- [P1807 最长路](https://www.luogu.com.cn/problem/P1807) · 普及
- [P1825 [USACO11OPEN] Corn Maze S](https://www.luogu.com.cn/problem/P1825) · 普及
- [P1929 迷之阶梯](https://www.luogu.com.cn/problem/P1929) · 普及
- [P1126 [CERC1996] 机器人搬重物](https://www.luogu.com.cn/problem/P1126) · 普及+/提高−
- [P1225 [CEOI 1999] 黑白棋游戏](https://www.luogu.com.cn/problem/P1225) · 普及+/提高−
- [P1613 跑路](https://www.luogu.com.cn/problem/P1613) · 普及+/提高−
- [P1948 [USACO08JAN] Telephone Lines S](https://www.luogu.com.cn/problem/P1948) · 普及+/提高−
- [P1514 [NOIP 2010 提高组] 引水入城](https://www.luogu.com.cn/problem/P1514) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高
- [P1232 [NOI2013] 树的计数](https://www.luogu.com.cn/problem/P1232) · 省选/NOI−

**BFS：最短路模型**（20 题）

- [P1331 海战](https://www.luogu.com.cn/problem/P1331) · 普及−
- [P1451 求细胞数量](https://www.luogu.com.cn/problem/P1451) · 普及−
- [P1596 [USACO10OCT] Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及−
- [P1700 [USACO19OPEN] Milk Factory B](https://www.luogu.com.cn/problem/P1700) · 普及−
- [P1037 [NOIP 2002 普及组] 产生数](https://www.luogu.com.cn/problem/P1037) · 普及
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1332 血色先锋队](https://www.luogu.com.cn/problem/P1332) · 普及
- [P1364 医院设置](https://www.luogu.com.cn/problem/P1364) · 普及
- [P1395 会议](https://www.luogu.com.cn/problem/P1395) · 普及
- [P1673 [USACO05FEB] Part Acquisition S](https://www.luogu.com.cn/problem/P1673) · 普及
- [P1811 最短路](https://www.luogu.com.cn/problem/P1811) · 普及
- [P1845 影像之结构化特征](https://www.luogu.com.cn/problem/P1845) · 普及
- [P1902 刺杀大使](https://www.luogu.com.cn/problem/P1902) · 普及
- [P1032 [NOIP 2002 提高组] 字串变换（疑似错题）](https://www.luogu.com.cn/problem/P1032) · 普及+/提高−
- [P1379 八数码难题](https://www.luogu.com.cn/problem/P1379) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−
- [P1849 [USACO12MAR] Tractor S](https://www.luogu.com.cn/problem/P1849) · 普及+/提高−
- [P1949 [NOI2001] 聪明的打字员](https://www.luogu.com.cn/problem/P1949) · 普及+/提高−
- [P1822 魔法指纹](https://www.luogu.com.cn/problem/P1822) · 提高
- [P1979 [NOIP 2013 提高组] 华容道](https://www.luogu.com.cn/problem/P1979) · 提高+/省选−

**BFS：多源 BFS**（20 题）

- [P1460 [USACO2.1] 健康的荷斯坦奶牛 Healthy Holsteins](https://www.luogu.com.cn/problem/P1460) · 普及−
- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1331 海战](https://www.luogu.com.cn/problem/P1331) · 普及−
- [P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及−
- [P1451 求细胞数量](https://www.luogu.com.cn/problem/P1451) · 普及−
- [P1506 拯救 oibh 总部](https://www.luogu.com.cn/problem/P1506) · 普及−
- [P1536 村村通](https://www.luogu.com.cn/problem/P1536) · 普及−
- [P1588 [USACO07OPEN] Catch That Cow S](https://www.luogu.com.cn/problem/P1588) · 普及−
- [P1596 [USACO10OCT] Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及−
- [P1699 [USACO19OPEN] Bucket Brigade B](https://www.luogu.com.cn/problem/P1699) · 普及−
- [P1700 [USACO19OPEN] Milk Factory B](https://www.luogu.com.cn/problem/P1700) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1256 [POI 1999 R2] 显示图像](https://www.luogu.com.cn/problem/P1256) · 普及
- [P1747 好奇怪的游戏](https://www.luogu.com.cn/problem/P1747) · 普及
- [P1037 [NOIP 2002 普及组] 产生数](https://www.luogu.com.cn/problem/P1037) · 普及
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P1189 [COI 2001] SEARCH](https://www.luogu.com.cn/problem/P1189) · 普及
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1710 地铁涨价](https://www.luogu.com.cn/problem/P1710) · 提高

**BFS：最小步数模型**（20 题）

- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1331 海战](https://www.luogu.com.cn/problem/P1331) · 普及−
- [P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及−
- [P1451 求细胞数量](https://www.luogu.com.cn/problem/P1451) · 普及−
- [P1460 [USACO2.1] 健康的荷斯坦奶牛 Healthy Holsteins](https://www.luogu.com.cn/problem/P1460) · 普及−
- [P1506 拯救 oibh 总部](https://www.luogu.com.cn/problem/P1506) · 普及−
- [P1536 村村通](https://www.luogu.com.cn/problem/P1536) · 普及−
- [P1588 [USACO07OPEN] Catch That Cow S](https://www.luogu.com.cn/problem/P1588) · 普及−
- [P1596 [USACO10OCT] Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及−
- [P1699 [USACO19OPEN] Bucket Brigade B](https://www.luogu.com.cn/problem/P1699) · 普及−
- [P1700 [USACO19OPEN] Milk Factory B](https://www.luogu.com.cn/problem/P1700) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1037 [NOIP 2002 普及组] 产生数](https://www.luogu.com.cn/problem/P1037) · 普及
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P1189 [COI 2001] SEARCH](https://www.luogu.com.cn/problem/P1189) · 普及
- [P1256 [POI 1999 R2] 显示图像](https://www.luogu.com.cn/problem/P1256) · 普及
- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P1332 血色先锋队](https://www.luogu.com.cn/problem/P1332) · 普及
- [P1346 [CHCI 2002 Regional Competition Juniors] 电车](https://www.luogu.com.cn/problem/P1346) · 普及

**BFS：双端队列广搜**（20 题）

- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1331 海战](https://www.luogu.com.cn/problem/P1331) · 普及−
- [P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及−
- [P1451 求细胞数量](https://www.luogu.com.cn/problem/P1451) · 普及−
- [P1460 [USACO2.1] 健康的荷斯坦奶牛 Healthy Holsteins](https://www.luogu.com.cn/problem/P1460) · 普及−
- [P1506 拯救 oibh 总部](https://www.luogu.com.cn/problem/P1506) · 普及−
- [P1536 村村通](https://www.luogu.com.cn/problem/P1536) · 普及−
- [P1588 [USACO07OPEN] Catch That Cow S](https://www.luogu.com.cn/problem/P1588) · 普及−
- [P1596 [USACO10OCT] Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及−
- [P1699 [USACO19OPEN] Bucket Brigade B](https://www.luogu.com.cn/problem/P1699) · 普及−
- [P1700 [USACO19OPEN] Milk Factory B](https://www.luogu.com.cn/problem/P1700) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1037 [NOIP 2002 普及组] 产生数](https://www.luogu.com.cn/problem/P1037) · 普及
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P1189 [COI 2001] SEARCH](https://www.luogu.com.cn/problem/P1189) · 普及
- [P1256 [POI 1999 R2] 显示图像](https://www.luogu.com.cn/problem/P1256) · 普及
- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P1332 血色先锋队](https://www.luogu.com.cn/problem/P1332) · 普及
- [P1346 [CHCI 2002 Regional Competition Juniors] 电车](https://www.luogu.com.cn/problem/P1346) · 普及

**BFS：双向广搜**（20 题）

- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1331 海战](https://www.luogu.com.cn/problem/P1331) · 普及−
- [P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及−
- [P1451 求细胞数量](https://www.luogu.com.cn/problem/P1451) · 普及−
- [P1460 [USACO2.1] 健康的荷斯坦奶牛 Healthy Holsteins](https://www.luogu.com.cn/problem/P1460) · 普及−
- [P1506 拯救 oibh 总部](https://www.luogu.com.cn/problem/P1506) · 普及−
- [P1536 村村通](https://www.luogu.com.cn/problem/P1536) · 普及−
- [P1588 [USACO07OPEN] Catch That Cow S](https://www.luogu.com.cn/problem/P1588) · 普及−
- [P1596 [USACO10OCT] Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及−
- [P1699 [USACO19OPEN] Bucket Brigade B](https://www.luogu.com.cn/problem/P1699) · 普及−
- [P1700 [USACO19OPEN] Milk Factory B](https://www.luogu.com.cn/problem/P1700) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1037 [NOIP 2002 普及组] 产生数](https://www.luogu.com.cn/problem/P1037) · 普及
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P1189 [COI 2001] SEARCH](https://www.luogu.com.cn/problem/P1189) · 普及
- [P1256 [POI 1999 R2] 显示图像](https://www.luogu.com.cn/problem/P1256) · 普及
- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P1332 血色先锋队](https://www.luogu.com.cn/problem/P1332) · 普及
- [P1346 [CHCI 2002 Regional Competition Juniors] 电车](https://www.luogu.com.cn/problem/P1346) · 普及

**BFS：A***（17 题）

- [P3030 [USACO11NOV] Tile Exchanging S](https://www.luogu.com.cn/problem/P3030) · 普及
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P2346 四子连棋](https://www.luogu.com.cn/problem/P2346) · 普及+/提高−
- [P1379 八数码难题](https://www.luogu.com.cn/problem/P1379) · 普及+/提高−
- [P1139 单向双轨道](https://www.luogu.com.cn/problem/P1139) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P2324 [SCOI2005] 骑士精神](https://www.luogu.com.cn/problem/P2324) · 提高
- [P2901 [USACO08MAR] Cow Jogging G](https://www.luogu.com.cn/problem/P2901) · 提高
- [P3032 [USACO11NOV] Binary Sudoku G](https://www.luogu.com.cn/problem/P3032) · 提高
- [P1120 [CERC 1995] 小木棍](https://www.luogu.com.cn/problem/P1120) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P5507 机关](https://www.luogu.com.cn/problem/P5507) · 提高
- [P7271 [BalticOI 2002] Speed Limits (Day1)](https://www.luogu.com.cn/problem/P7271) · 提高
- [P2534 [AHOI2012] 铁盘整理](https://www.luogu.com.cn/problem/P2534) · 提高
- [P1526 [NOI2003] 智破连环阵](https://www.luogu.com.cn/problem/P1526) · NOI/NOI+/CTSC
- [P16188 [ZJOI2014] 2048](https://www.luogu.com.cn/problem/P16188) · NOI/NOI+/CTSC
- [P7558 [JOISC 2021] 曲芸飛行 (Day1)](https://www.luogu.com.cn/problem/P7558) · NOI/NOI+/CTSC

**DFS：连通性模型**（20 题）

- [P1030 [NOIP 2001 普及组] 求先序排列](https://www.luogu.com.cn/problem/P1030) · 普及−
- [P1157 组合的输出](https://www.luogu.com.cn/problem/P1157) · 普及−
- [P1252 马拉松接力赛](https://www.luogu.com.cn/problem/P1252) · 普及−
- [B3625 迷宫寻路](https://www.luogu.com.cn/problem/B3625) · 普及−
- [P5318 【深基18.例3】查找文献](https://www.luogu.com.cn/problem/P5318) · 普及−
- [P1123 取数游戏](https://www.luogu.com.cn/problem/P1123) · 普及
- [P1498 南蛮图腾](https://www.luogu.com.cn/problem/P1498) · 普及
- [P10722 [GESP202406 六级] 二叉树](https://www.luogu.com.cn/problem/P10722) · 普及
- [P14552 [ROI 2013 Day1] 乌拉尔冰球赛](https://www.luogu.com.cn/problem/P14552) · 普及
- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1239 计数器](https://www.luogu.com.cn/problem/P1239) · 普及+/提高−
- [P1433 吃奶酪](https://www.luogu.com.cn/problem/P1433) · 普及+/提高−
- [P6150 [USACO20FEB] Clock Tree S](https://www.luogu.com.cn/problem/P6150) · 普及+/提高−
- [P8971 『GROI-R1』 虹色的彼岸花](https://www.luogu.com.cn/problem/P8971) · 普及+/提高−
- [P16252 [蓝桥杯 2026 省研究生组] 通信链路](https://www.luogu.com.cn/problem/P16252) · 普及+/提高−
- [P1245 电话号码](https://www.luogu.com.cn/problem/P1245) · 提高
- [P1312 [NOIP 2011 提高组] Mayan 游戏](https://www.luogu.com.cn/problem/P1312) · 提高
- [P2428 债务清单](https://www.luogu.com.cn/problem/P2428) · 提高
- [P12427 [BalticOI 2025] Tour](https://www.luogu.com.cn/problem/P12427) · 提高
- [P7816 「Stoi2029」以父之名](https://www.luogu.com.cn/problem/P7816) · 省选/NOI−

**DFS：搜索顺序**（20 题）

- [P1036 [NOIP 2002 普及组] 选数](https://www.luogu.com.cn/problem/P1036) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1218 [USACO1.5] 特殊的质数肋骨 Superprime Rib](https://www.luogu.com.cn/problem/P1218) · 普及−
- [P1294 高手去散步](https://www.luogu.com.cn/problem/P1294) · 普及−
- [P1644 跳马问题](https://www.luogu.com.cn/problem/P1644) · 普及−
- [P1030 [NOIP 2001 普及组] 求先序排列](https://www.luogu.com.cn/problem/P1030) · 普及−
- [P1157 组合的输出](https://www.luogu.com.cn/problem/P1157) · 普及−
- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1252 马拉松接力赛](https://www.luogu.com.cn/problem/P1252) · 普及−
- [P1118 [USACO06FEB] Backward Digit Sums G/S](https://www.luogu.com.cn/problem/P1118) · 普及
- [P1219 [USACO1.5] 八皇后 Checker Challenge](https://www.luogu.com.cn/problem/P1219) · 普及
- [P1670 [USACO04DEC] Tree Cutting S](https://www.luogu.com.cn/problem/P1670) · 普及
- [P1043 [NOIP 2003 普及组] 数字游戏](https://www.luogu.com.cn/problem/P1043) · 普及+/提高−
- [P1341 无序字母对](https://www.luogu.com.cn/problem/P1341) · 普及+/提高−
- [P1378 油滴扩展](https://www.luogu.com.cn/problem/P1378) · 普及+/提高−
- [P1092 [NOIP 2004 提高组] 虫食算](https://www.luogu.com.cn/problem/P1092) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1283 [ICPC 1999 Tehran R] 平板涂色](https://www.luogu.com.cn/problem/P1283) · 提高
- [P1463 [POI 2001 R1 / ZJOI2006 / HAOI2007] 反素数](https://www.luogu.com.cn/problem/P1463) · 提高
- [P1477 [NOI2008] 假面舞会](https://www.luogu.com.cn/problem/P1477) · 提高

**DFS：剪枝与优化**（20 题）

- [P1145 [CERC 1995] 约瑟夫](https://www.luogu.com.cn/problem/P1145) · 普及−
- [P1927 防护伞](https://www.luogu.com.cn/problem/P1927) · 普及−
- [P2383 狗哥玩木棒](https://www.luogu.com.cn/problem/P2383) · 普及
- [P2729 [USACO3.2] 饲料调配 Feed Ratios](https://www.luogu.com.cn/problem/P2729) · 普及
- [P3139 [USACO16FEB] Milk Pails S](https://www.luogu.com.cn/problem/P3139) · 普及
- [B3624 猫粮规划](https://www.luogu.com.cn/problem/B3624) · 普及
- [P1731 [NOI1999] 生日蛋糕](https://www.luogu.com.cn/problem/P1731) · 普及+/提高−
- [P2275 [HNOI2002] 灌溉问题](https://www.luogu.com.cn/problem/P2275) · 普及+/提高−
- [P2739 [USACO4.4] 棋盘游戏 Shuttle Puzzle](https://www.luogu.com.cn/problem/P2739) · 普及+/提高−
- [P3956 [NOIP 2017 普及组] 棋盘](https://www.luogu.com.cn/problem/P3956) · 普及+/提高−
- [P1585 魔法阵](https://www.luogu.com.cn/problem/P1585) · 提高
- [P2236 [HNOI2002] 彩票](https://www.luogu.com.cn/problem/P2236) · 提高
- [P2567 [SCOI2010] 幸运数字](https://www.luogu.com.cn/problem/P2567) · 提高
- [P3053 [USACO12OPEN] Unlocking Blocks S](https://www.luogu.com.cn/problem/P3053) · 提高
- [B3791 [信息与未来 2023] 电路布线](https://www.luogu.com.cn/problem/B3791) · 提高
- [P3947 肝活动](https://www.luogu.com.cn/problem/P3947) · 提高
- [P2540 [NOIP 2015 提高组] 斗地主 加强版](https://www.luogu.com.cn/problem/P2540) · 省选/NOI−
- [P3790 文艺数学题](https://www.luogu.com.cn/problem/P3790) · 省选/NOI−
- [P3208 [HNOI2010] 矩阵](https://www.luogu.com.cn/problem/P3208) · NOI/NOI+/CTSC
- [P3798 辉夜姬的十道难题](https://www.luogu.com.cn/problem/P3798) · NOI/NOI+/CTSC

**DFS：迭代加深**（7 题）

- [P1374 进攻幽暗城](https://www.luogu.com.cn/problem/P1374) · 普及+/提高−
- [P10489 [IOI 1994] The Buses](https://www.luogu.com.cn/problem/P10489) · 普及+/提高−
- [P2346 四子连棋](https://www.luogu.com.cn/problem/P2346) · 普及+/提高−
- [P10494 [USACO02FEB] Power Hungry Cows](https://www.luogu.com.cn/problem/P10494) · 提高
- [P12431 [BalticOI 2025] Gingerbread](https://www.luogu.com.cn/problem/P12431) · 提高
- [P1763 埃及分数](https://www.luogu.com.cn/problem/P1763) · 提高+/省选−
- [P16188 [ZJOI2014] 2048](https://www.luogu.com.cn/problem/P16188) · NOI/NOI+/CTSC

**DFS：双向 DFS**（20 题）

- [P1466 [USACO2.2] 集合 Subset Sums](https://www.luogu.com.cn/problem/P1466) · 普及
- [P16519 [GKS 2015 #E] Robot Rock Band](https://www.luogu.com.cn/problem/P16519) · 普及
- [P5195 [USACO05DEC] Knights of Ni S](https://www.luogu.com.cn/problem/P5195) · 普及+/提高−
- [P9234 [蓝桥杯 2023 省 A] 买瓜](https://www.luogu.com.cn/problem/P9234) · 普及+/提高−
- [P10488 [BAPC 2006 资格赛] Booksort](https://www.luogu.com.cn/problem/P10488) · 普及+/提高−
- [P11919 [PA 2025] 水族馆 / Akwarium](https://www.luogu.com.cn/problem/P11919) · 普及+/提高−
- [P2962 [USACO09NOV] Lights G](https://www.luogu.com.cn/problem/P2962) · 提高
- [P3878 [TJOI2010] 分金币](https://www.luogu.com.cn/problem/P3878) · 提高
- [P8817 [CSP-S 2022] 假期计划](https://www.luogu.com.cn/problem/P8817) · 提高
- [P11122 [ROIR 2024] 表格游戏 (Day 1)](https://www.luogu.com.cn/problem/P11122) · 提高
- [P13410 [GCJ 2010 Finals] Travel Plan](https://www.luogu.com.cn/problem/P13410) · 提高
- [P16068 [CSPro 32] 彩色路径](https://www.luogu.com.cn/problem/P16068) · 提高
- [P8906 [USACO22DEC] Breakdown P](https://www.luogu.com.cn/problem/P8906) · 提高+/省选−
- [P12371 【模板】最大团/最大独立集](https://www.luogu.com.cn/problem/P12371) · 提高+/省选−
- [P7105 「C.E.L.U-01」门禁](https://www.luogu.com.cn/problem/P7105) · 省选/NOI−
- [P12904 [NERC 2020] Equilibrium Point /\/\](https://www.luogu.com.cn/problem/P12904) · 省选/NOI−
- [P13725 [GCPC 2024] Jigsaw Present](https://www.luogu.com.cn/problem/P13725) · 省选/NOI−
- [B4299 [蓝桥杯青少年组国赛 2022] 路线](https://www.luogu.com.cn/problem/B4299) · NOI/NOI+/CTSC
- [P6962 [NEERC 2017] Knapsack Cryptosystem](https://www.luogu.com.cn/problem/P6962) · NOI/NOI+/CTSC
- [P17557 「WWOI R4」XOR and Number Theory Ⅱ](https://www.luogu.com.cn/problem/P17557) · NOI/NOI+/CTSC

**DFS：IDA***（18 题）

- [P2775 机器人路径规划问题（疑似错题）](https://www.luogu.com.cn/problem/P2775) · 暂无评定
- [P3030 [USACO11NOV] Tile Exchanging S](https://www.luogu.com.cn/problem/P3030) · 普及
- [P1379 八数码难题](https://www.luogu.com.cn/problem/P1379) · 普及+/提高−
- [P2346 四子连棋](https://www.luogu.com.cn/problem/P2346) · 普及+/提高−
- [P10488 [BAPC 2006 资格赛] Booksort](https://www.luogu.com.cn/problem/P10488) · 普及+/提高−
- [P1139 单向双轨道](https://www.luogu.com.cn/problem/P1139) · 提高
- [P2324 [SCOI2005] 骑士精神](https://www.luogu.com.cn/problem/P2324) · 提高
- [P2534 [AHOI2012] 铁盘整理](https://www.luogu.com.cn/problem/P2534) · 提高
- [P3032 [USACO11NOV] Binary Sudoku G](https://www.luogu.com.cn/problem/P3032) · 提高
- [P10494 [USACO02FEB] Power Hungry Cows](https://www.luogu.com.cn/problem/P10494) · 提高
- [P1120 [CERC 1995] 小木棍](https://www.luogu.com.cn/problem/P1120) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P5507 机关](https://www.luogu.com.cn/problem/P5507) · 提高
- [P7271 [BalticOI 2002] Speed Limits (Day1)](https://www.luogu.com.cn/problem/P7271) · 提高
- [P2540 [NOIP 2015 提高组] 斗地主 加强版](https://www.luogu.com.cn/problem/P2540) · 省选/NOI−
- [P16188 [ZJOI2014] 2048](https://www.luogu.com.cn/problem/P16188) · NOI/NOI+/CTSC
- [P7558 [JOISC 2021] 曲芸飛行 (Day1)](https://www.luogu.com.cn/problem/P7558) · NOI/NOI+/CTSC

#### 图基础

**树与图存储（邻接表）**（20 题）

- [B4292 [蓝桥杯青少年组省赛 2022] 路线](https://www.luogu.com.cn/problem/B4292) · 普及−
- [P10109 [GESP202312 六级] 工作沟通](https://www.luogu.com.cn/problem/P10109) · 普及−
- [B3625 迷宫寻路](https://www.luogu.com.cn/problem/B3625) · 普及−
- [P5318 【深基18.例3】查找文献](https://www.luogu.com.cn/problem/P5318) · 普及−
- [P10477 [NWERC 2003] Subway tree systems](https://www.luogu.com.cn/problem/P10477) · 普及
- [P11280 「GFOI Round 2」Jom & Terry](https://www.luogu.com.cn/problem/P11280) · 普及
- [P17014 [GESP202606 七级] 染色](https://www.luogu.com.cn/problem/P17014) · 普及
- [P17459 [GESP202609 七级] 必经之路](https://www.luogu.com.cn/problem/P17459) · 普及
- [P10722 [GESP202406 六级] 二叉树](https://www.luogu.com.cn/problem/P10722) · 普及
- [P14552 [ROI 2013 Day1] 乌拉尔冰球赛](https://www.luogu.com.cn/problem/P14552) · 普及
- [P5543 [USACO19FEB] The Great Revegetation S](https://www.luogu.com.cn/problem/P5543) · 普及+/提高−
- [P6696 [BalticOI 2020] 图 (Day2)](https://www.luogu.com.cn/problem/P6696) · 普及+/提高−
- [P7775 [COCI 2009/2010 #2] VUK](https://www.luogu.com.cn/problem/P7775) · 普及+/提高−
- [P14799 [JOI 2026 二次预选] 比太郎之旅 3 / Bitaro's Travel 3](https://www.luogu.com.cn/problem/P14799) · 普及+/提高−
- [P1892 [BalticOI 2003] 团伙 (Day 2)](https://www.luogu.com.cn/problem/P1892) · 普及+/提高−
- [P6150 [USACO20FEB] Clock Tree S](https://www.luogu.com.cn/problem/P6150) · 普及+/提高−
- [P8971 『GROI-R1』 虹色的彼岸花](https://www.luogu.com.cn/problem/P8971) · 普及+/提高−
- [P7876 「SWTR-7」Scores（hard version）](https://www.luogu.com.cn/problem/P7876) · 提高
- [P17906 「LXQOI R2 A」气球路径](https://www.luogu.com.cn/problem/P17906) · 提高
- [P7508 「Wdsr-2.5」第二次月面战争](https://www.luogu.com.cn/problem/P7508) · 提高+/省选−

**树与图遍历**（20 题）

- [B2169 树的深度优先遍历序列](https://www.luogu.com.cn/problem/B2169) · 普及−
- [B2172 树的广度优先遍历序列](https://www.luogu.com.cn/problem/B2172) · 普及−
- [P5908 猫猫和企鹅](https://www.luogu.com.cn/problem/P5908) · 普及−
- [P12343 [蓝桥杯 2025 省 AB/Python B 第二场] 树上寻宝](https://www.luogu.com.cn/problem/P12343) · 普及−
- [P17458 [GESP202609 六级] 分树规划](https://www.luogu.com.cn/problem/P17458) · 普及−
- [P2814 家谱](https://www.luogu.com.cn/problem/P2814) · 普及
- [P11249 [GESP202409 七级] 小杨寻宝](https://www.luogu.com.cn/problem/P11249) · 普及
- [P11624 [迷宫寻路 Round 3] 挂掉的模板](https://www.luogu.com.cn/problem/P11624) · 普及
- [P12317 [蓝桥杯 2024 国 C] 树的结点值](https://www.luogu.com.cn/problem/P12317) · 普及
- [P12906 [NERC 2020] Guide](https://www.luogu.com.cn/problem/P12906) · 普及
- [P17276 『__OI R1』Rotating Mole](https://www.luogu.com.cn/problem/P17276) · 普及
- [P4974 毒瘤之神秘通道](https://www.luogu.com.cn/problem/P4974) · 普及+/提高−
- [P10725 [GESP202406 八级] 最远点对](https://www.luogu.com.cn/problem/P10725) · 普及+/提高−
- [P12255 [蓝桥杯 2024 国 Java B] 园丁](https://www.luogu.com.cn/problem/P12255) · 普及+/提高−
- [P5588 小猪佩奇爬树](https://www.luogu.com.cn/problem/P5588) · 提高
- [P9433 [NAPC-#1] Stage5 - Conveyors](https://www.luogu.com.cn/problem/P9433) · 提高
- [P17130 [ICPC 2025 Shanghai R] Yet another mailbox problem](https://www.luogu.com.cn/problem/P17130) · 提高
- [P15446 「IXOI R1」BA BA 博弈](https://www.luogu.com.cn/problem/P15446) · 提高+/省选−
- [P11315 [RMI 2021] 速通 / Speedrun](https://www.luogu.com.cn/problem/P11315) · 省选/NOI−
- [P15108 白井黑子](https://www.luogu.com.cn/problem/P15108) · NOI/NOI+/CTSC

**拓扑排序**（20 题）

- [P1113 [USACO02FEB] 杂务](https://www.luogu.com.cn/problem/P1113) · 普及
- [P1194 买礼物](https://www.luogu.com.cn/problem/P1194) · 普及
- [P2196 [NOIP 1996 提高组] 挖地雷](https://www.luogu.com.cn/problem/P2196) · 普及
- [P2661 [NOIP 2015 提高组] 信息传递](https://www.luogu.com.cn/problem/P2661) · 普及
- [P2883 [USACO07MAR] Cow Traffic S](https://www.luogu.com.cn/problem/P2883) · 普及
- [P3183 [HAOI2016] 食物链](https://www.luogu.com.cn/problem/P3183) · 普及
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1983 [NOIP 2013 普及组] 车站分级](https://www.luogu.com.cn/problem/P1983) · 普及+/提高−
- [P2656 采蘑菇](https://www.luogu.com.cn/problem/P2656) · 普及+/提高−
- [P2899 [USACO08JAN] Cell Phone Network G](https://www.luogu.com.cn/problem/P2899) · 普及+/提高−
- [P3387 【模板】缩点 / 强连通分量](https://www.luogu.com.cn/problem/P3387) · 普及+/提高−
- [P1543 [POI 2004] SZP](https://www.luogu.com.cn/problem/P1543) · 提高
- [P2403 [SDOI2010] 所驼门王的宝藏](https://www.luogu.com.cn/problem/P2403) · 提高
- [P3008 [USACO11JAN] Roads and Planes G](https://www.luogu.com.cn/problem/P3008) · 提高
- [P3275 [SCOI2011] 糖果](https://www.luogu.com.cn/problem/P3275) · 提高
- [P2149 [SDOI2009] Elaxia的路线](https://www.luogu.com.cn/problem/P2149) · 提高+/省选−
- [P3825 [NOI2017] 游戏](https://www.luogu.com.cn/problem/P3825) · 提高+/省选−
- [P2164 [SHOI2007] 交通网络](https://www.luogu.com.cn/problem/P2164) · 省选/NOI−
- [P3244 [HNOI2015] 落忆枫音](https://www.luogu.com.cn/problem/P3244) · 省选/NOI−
- [P3588 [POI 2015 R2] 沙漠 Desert](https://www.luogu.com.cn/problem/P3588) · 省选/NOI−

#### 最短路

**单源最短路：建图方式**（20 题）

- [P1359 租用游艇](https://www.luogu.com.cn/problem/P1359) · 普及−
- [P1796 汤姆斯的天堂梦](https://www.luogu.com.cn/problem/P1796) · 普及−
- [P1339 [USACO09OCT] Heat Wave G](https://www.luogu.com.cn/problem/P1339) · 普及
- [P1342 [CERC1998] 请柬](https://www.luogu.com.cn/problem/P1342) · 普及
- [P1529 [USACO2.4] 回家 Bessie Come Home](https://www.luogu.com.cn/problem/P1529) · 普及
- [P1629 邮递员送信](https://www.luogu.com.cn/problem/P1629) · 普及
- [P1690 贪婪的 Copy](https://www.luogu.com.cn/problem/P1690) · 普及
- [P1744 采购特价商品](https://www.luogu.com.cn/problem/P1744) · 普及
- [P1828 [USACO3.2] 香甜的黄油 Sweet Butter](https://www.luogu.com.cn/problem/P1828) · 普及
- [P1938 [USACO09NOV] Job Hunt S](https://www.luogu.com.cn/problem/P1938) · 普及
- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1608 路径统计](https://www.luogu.com.cn/problem/P1608) · 普及+/提高−
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1772 [ZJOI2006] 物流运输](https://www.luogu.com.cn/problem/P1772) · 提高
- [P1841 [JSOI2007] 重要的城市](https://www.luogu.com.cn/problem/P1841) · 提高
- [P1261 [CERC2002] 服务器储存信息问题](https://www.luogu.com.cn/problem/P1261) · 省选/NOI−

**单源最短路：综合应用**（20 题）

- [P1359 租用游艇](https://www.luogu.com.cn/problem/P1359) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1796 汤姆斯的天堂梦](https://www.luogu.com.cn/problem/P1796) · 普及−
- [P1280 [CHCI 2002 National Competition #2 Juniors] 尼克的任务](https://www.luogu.com.cn/problem/P1280) · 普及
- [P1576 最小花费](https://www.luogu.com.cn/problem/P1576) · 普及
- [P1821 [USACO07FEB] Cow Party S](https://www.luogu.com.cn/problem/P1821) · 普及
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1339 [USACO09OCT] Heat Wave G](https://www.luogu.com.cn/problem/P1339) · 普及
- [P1342 [CERC1998] 请柬](https://www.luogu.com.cn/problem/P1342) · 普及
- [P1364 医院设置](https://www.luogu.com.cn/problem/P1364) · 普及
- [P1396 营救](https://www.luogu.com.cn/problem/P1396) · 普及
- [P1529 [USACO2.4] 回家 Bessie Come Home](https://www.luogu.com.cn/problem/P1529) · 普及
- [P1629 邮递员送信](https://www.luogu.com.cn/problem/P1629) · 普及
- [P1656 炸铁路](https://www.luogu.com.cn/problem/P1656) · 普及
- [P1673 [USACO05FEB] Part Acquisition S](https://www.luogu.com.cn/problem/P1673) · 普及
- [P1690 贪婪的 Copy](https://www.luogu.com.cn/problem/P1690) · 普及
- [P1735 字母迷宫](https://www.luogu.com.cn/problem/P1735) · 普及
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1875 佳佳的魔法药水【数据有误】](https://www.luogu.com.cn/problem/P1875) · 普及+/提高−
- [P1813 拯救小 tim](https://www.luogu.com.cn/problem/P1813) · 提高

**单源最短路：扩展应用**（20 题）

- [P1359 租用游艇](https://www.luogu.com.cn/problem/P1359) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1796 汤姆斯的天堂梦](https://www.luogu.com.cn/problem/P1796) · 普及−
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1280 [CHCI 2002 National Competition #2 Juniors] 尼克的任务](https://www.luogu.com.cn/problem/P1280) · 普及
- [P1339 [USACO09OCT] Heat Wave G](https://www.luogu.com.cn/problem/P1339) · 普及
- [P1342 [CERC1998] 请柬](https://www.luogu.com.cn/problem/P1342) · 普及
- [P1364 医院设置](https://www.luogu.com.cn/problem/P1364) · 普及
- [P1396 营救](https://www.luogu.com.cn/problem/P1396) · 普及
- [P1529 [USACO2.4] 回家 Bessie Come Home](https://www.luogu.com.cn/problem/P1529) · 普及
- [P1576 最小花费](https://www.luogu.com.cn/problem/P1576) · 普及
- [P1629 邮递员送信](https://www.luogu.com.cn/problem/P1629) · 普及
- [P1656 炸铁路](https://www.luogu.com.cn/problem/P1656) · 普及
- [P1673 [USACO05FEB] Part Acquisition S](https://www.luogu.com.cn/problem/P1673) · 普及
- [P1690 贪婪的 Copy](https://www.luogu.com.cn/problem/P1690) · 普及
- [P1735 字母迷宫](https://www.luogu.com.cn/problem/P1735) · 普及
- [P1744 采购特价商品](https://www.luogu.com.cn/problem/P1744) · 普及
- [P1807 最长路](https://www.luogu.com.cn/problem/P1807) · 普及
- [P1811 最短路](https://www.luogu.com.cn/problem/P1811) · 普及
- [P1821 [USACO07FEB] Cow Party S](https://www.luogu.com.cn/problem/P1821) · 普及

**Floyd 算法及变形**（20 题）

- [P1394 山上的国度](https://www.luogu.com.cn/problem/P1394) · 普及
- [P2850 [USACO06DEC] Wormholes G](https://www.luogu.com.cn/problem/P2850) · 普及
- [P2888 [USACO07NOV] Cow Hurdles S](https://www.luogu.com.cn/problem/P2888) · 普及
- [P2912 [USACO08OCT] Pasture Walking G](https://www.luogu.com.cn/problem/P2912) · 普及
- [P3416 [USACO16DEC] Moocast S](https://www.luogu.com.cn/problem/P3416) · 普及
- [B3611 【模板】传递闭包](https://www.luogu.com.cn/problem/B3611) · 普及
- [P3905 道路重建](https://www.luogu.com.cn/problem/P3905) · 普及
- [P5865 [SEERC 2018] Tree](https://www.luogu.com.cn/problem/P5865) · 普及
- [P8816 [CSP-J 2022] 上升点列](https://www.luogu.com.cn/problem/P8816) · 普及
- [P10942 GF和猫咪的玩具](https://www.luogu.com.cn/problem/P10942) · 普及
- [P2047 [NOI2007] 社交网络](https://www.luogu.com.cn/problem/P2047) · 普及+/提高−
- [P2881 [USACO07MAR]      Ranking      the      Cows      G](https://www.luogu.com.cn/problem/P2881) · 普及+/提高−
- [P5096 [USACO04OPEN] Cave Cows 1](https://www.luogu.com.cn/problem/P5096) · 普及+/提高−
- [P8186 [USACO22FEB] Redistributing Gifts S](https://www.luogu.com.cn/problem/P8186) · 普及+/提高−
- [P13167 [GCJ 2017 #1B] Pony Express](https://www.luogu.com.cn/problem/P13167) · 普及+/提高−
- [P13519 [KOI 2025 #2] 通行费](https://www.luogu.com.cn/problem/P13519) · 普及+/提高−
- [P2966 [USACO09DEC] Cow Toll Paths G](https://www.luogu.com.cn/problem/P2966) · 提高
- [P10339 [THUSC 2019] 补给计划](https://www.luogu.com.cn/problem/P10339) · 提高
- [P3530 [POI 2012] FES-Festival](https://www.luogu.com.cn/problem/P3530) · 提高+/省选−
- [P13648 [NOISG 2016] Rock Climbing](https://www.luogu.com.cn/problem/P13648) · 省选/NOI−

**SPFA 求负环**（14 题）

- [P3385 【模板】负环](https://www.luogu.com.cn/problem/P3385) · 普及
- [P6175 无向图的最小环问题](https://www.luogu.com.cn/problem/P6175) · 普及
- [P2850 [USACO06DEC] Wormholes G](https://www.luogu.com.cn/problem/P2850) · 普及
- [P2136 拉近距离](https://www.luogu.com.cn/problem/P2136) · 普及+/提高−
- [P2868 [USACO07DEC] Sightseeing Cows G](https://www.luogu.com.cn/problem/P2868) · 提高
- [P14038 [PAIO 2025] Adventure Plan](https://www.luogu.com.cn/problem/P14038) · 提高
- [P10927 [CEOI 1999] Sightseeing trip](https://www.luogu.com.cn/problem/P10927) · 提高
- [P1768 天路](https://www.luogu.com.cn/problem/P1768) · 提高
- [P7624 [AHOI2021初中组] 地铁](https://www.luogu.com.cn/problem/P7624) · 提高+/省选−
- [P3530 [POI 2012] FES-Festival](https://www.luogu.com.cn/problem/P3530) · 提高+/省选−
- [P3288 [SCOI2014] 方伯伯运椰子](https://www.luogu.com.cn/problem/P3288) · 省选/NOI−
- [P10044 [CCPC 2023 北京市赛] 最小环](https://www.luogu.com.cn/problem/P10044) · 省选/NOI−
- [P8596 「KDOI-02」一个截的拦](https://www.luogu.com.cn/problem/P8596) · NOI/NOI+/CTSC
- [P3208 [HNOI2010] 矩阵](https://www.luogu.com.cn/problem/P3208) · NOI/NOI+/CTSC

**差分约束**（20 题）

- [P1250 种树](https://www.luogu.com.cn/problem/P1250) · 普及
- [P1645 序列](https://www.luogu.com.cn/problem/P1645) · 普及
- [P1986 元旦晚会](https://www.luogu.com.cn/problem/P1986) · 普及
- [P6145 [USACO20FEB] Timeline G](https://www.luogu.com.cn/problem/P6145) · 普及
- [P10934 西瓜种植](https://www.luogu.com.cn/problem/P10934) · 普及
- [P4878 [USACO05DEC] Layout G](https://www.luogu.com.cn/problem/P4878) · 普及+/提高−
- [P5960 【模板】差分约束](https://www.luogu.com.cn/problem/P5960) · 普及+/提高−
- [P11453 [USACO24DEC] Deforestation S](https://www.luogu.com.cn/problem/P11453) · 普及+/提高−
- [P5590 赛车游戏](https://www.luogu.com.cn/problem/P5590) · 提高
- [P5751 [NOI1999] 01 串](https://www.luogu.com.cn/problem/P5751) · 提高
- [P10066 [CCO 2023] Binaria](https://www.luogu.com.cn/problem/P10066) · 提高
- [P10935 银河](https://www.luogu.com.cn/problem/P10935) · 提高
- [P12088 [RMI 2019] 还原 / Restore Arrays](https://www.luogu.com.cn/problem/P12088) · 提高
- [P12348 [蓝桥杯 2025 省 A 第二场] 交互](https://www.luogu.com.cn/problem/P12348) · 提高
- [P15859 [蓝桥杯第二届国际赛] 模糊滤镜](https://www.luogu.com.cn/problem/P15859) · 提高
- [P12976 受力分析 Force](https://www.luogu.com.cn/problem/P12976) · 提高+/省选−
- [P2474 [SCOI2008] 天平](https://www.luogu.com.cn/problem/P2474) · 省选/NOI−
- [P5532 [CCO 2019] Sirtet](https://www.luogu.com.cn/problem/P5532) · 省选/NOI−
- [P11427 [清华集训 2024] 绝顶之战](https://www.luogu.com.cn/problem/P11427) · 省选/NOI−
- [P17588 UTVPI](https://www.luogu.com.cn/problem/P17588) · 省选/NOI−

#### 最小生成树

**最小生成树：典型应用**（20 题）

- [B3603 [图论与代数结构 301] 最短树问题_1](https://www.luogu.com.cn/problem/B3603) · 普及−
- [P2504 [HAOI2006] 聪明的猴子](https://www.luogu.com.cn/problem/P2504) · 普及
- [P2872 [USACO07DEC] Building Roads S](https://www.luogu.com.cn/problem/P2872) · 普及
- [P1340 [IOI 2003] 兽径管理](https://www.luogu.com.cn/problem/P1340) · 普及+/提高−
- [P3623 [APIO2008] 免费道路](https://www.luogu.com.cn/problem/P3623) · 普及+/提高−
- [P15098 [ICPC 2025 LAC] Dangerous City](https://www.luogu.com.cn/problem/P15098) · 普及+/提高−
- [P2632 Explorer](https://www.luogu.com.cn/problem/P2632) · 提高
- [P2245 星际导航](https://www.luogu.com.cn/problem/P2245) · 提高
- [P9638 「yyOI R1」youyou 的军训](https://www.luogu.com.cn/problem/P9638) · 提高
- [P4197 [ONTAK2010] Peaks](https://www.luogu.com.cn/problem/P4197) · 提高+/省选−
- [P9984 [USACO23DEC] A Graph Problem P](https://www.luogu.com.cn/problem/P9984) · 提高+/省选−
- [P2387 [NOI2014] 魔法森林](https://www.luogu.com.cn/problem/P2387) · 省选/NOI−
- [P3249 [HNOI2016] 矿区](https://www.luogu.com.cn/problem/P3249) · 省选/NOI−
- [P3317 [SDOI2014] 重建](https://www.luogu.com.cn/problem/P3317) · 省选/NOI−
- [P6765 [APIO2020] 交换城市](https://www.luogu.com.cn/problem/P6765) · 省选/NOI−
- [P11593 [NordicOI 2024] Thin Ice](https://www.luogu.com.cn/problem/P11593) · 省选/NOI−
- [P13342 [EGOI 2025] Wind Turbines / 风力涡轮机](https://www.luogu.com.cn/problem/P13342) · 省选/NOI−
- [P16609 [SYSUCPC 2025] Road2](https://www.luogu.com.cn/problem/P16609) · 省选/NOI−
- [P13758 【MX-X17-T7】夏终](https://www.luogu.com.cn/problem/P13758) · NOI/NOI+/CTSC
- [P15426 Time to Heal](https://www.luogu.com.cn/problem/P15426) · NOI/NOI+/CTSC

**最小生成树：扩展应用**（20 题）

- [P2121 拆地毯](https://www.luogu.com.cn/problem/P2121) · 普及
- [P2212 [USACO14MAR] Watering the Fields S](https://www.luogu.com.cn/problem/P2212) · 普及
- [P2330 [SCOI2005] 繁忙的都市](https://www.luogu.com.cn/problem/P2330) · 普及
- [P2820 局域网](https://www.luogu.com.cn/problem/P2820) · 普及
- [P3366 【模板】最小生成树](https://www.luogu.com.cn/problem/P3366) · 普及
- [B3604 [图论与代数结构 302] 最短树问题_2](https://www.luogu.com.cn/problem/B3604) · 普及
- [P1265 公路修建](https://www.luogu.com.cn/problem/P1265) · 普及+/提高−
- [P2700 逐个击破](https://www.luogu.com.cn/problem/P2700) · 普及+/提高−
- [P2916 [USACO08NOV] Cheering up the Cow G](https://www.luogu.com.cn/problem/P2916) · 普及+/提高−
- [P3073 [USACO13FEB] Tractor S](https://www.luogu.com.cn/problem/P3073) · 普及+/提高−
- [P2573 [SCOI2012] 滑雪](https://www.luogu.com.cn/problem/P2573) · 提高
- [P3104 [USACO14MAR] Counting Friends G](https://www.luogu.com.cn/problem/P3104) · 提高
- [P3141 [USACO16FEB] Fenced In P](https://www.luogu.com.cn/problem/P3141) · 提高
- [P2619 [国家集训队] Tree I](https://www.luogu.com.cn/problem/P2619) · 提高+/省选−
- [P2792 [JSOI2008] 小店购物](https://www.luogu.com.cn/problem/P2792) · 省选/NOI−
- [P2906 [USACO08OPEN] Cow Neighborhoods G](https://www.luogu.com.cn/problem/P2906) · 省选/NOI−
- [P3264 [JLOI2015] 管道连接](https://www.luogu.com.cn/problem/P3264) · 省选/NOI−
- [P3280 [SCOI2013] 摩托车交易](https://www.luogu.com.cn/problem/P3280) · 省选/NOI−
- [P3639 [APIO2013] 道路费用](https://www.luogu.com.cn/problem/P3639) · 省选/NOI−
- [P3665 [USACO17OPEN] Switch Grass P](https://www.luogu.com.cn/problem/P3665) · 省选/NOI−

#### 二分图

**染色法**（20 题）

- [P1894 [USACO4.2] 完美的牛栏The Perfect Stall](https://www.luogu.com.cn/problem/P1894) · 普及+/提高−
- [P2319 [HNOI2006] 超级英雄](https://www.luogu.com.cn/problem/P2319) · 普及+/提高−
- [B3605 [图论与代数结构 401] 二分图匹配](https://www.luogu.com.cn/problem/B3605) · 普及+/提高−
- [P1559 运动员最佳匹配问题](https://www.luogu.com.cn/problem/P1559) · 提高
- [P2417 [SEERC 2000] 课程](https://www.luogu.com.cn/problem/P2417) · 提高
- [P2825 [HEOI2016/TJOI2016] 游戏](https://www.luogu.com.cn/problem/P2825) · 提高
- [P1129 [ZJOI2007] 矩阵游戏](https://www.luogu.com.cn/problem/P1129) · 提高+/省选−
- [P1285 [NEERC 2001] 队员分组](https://www.luogu.com.cn/problem/P1285) · 提高+/省选−
- [P3355 骑士共存问题](https://www.luogu.com.cn/problem/P3355) · 提高+/省选−
- [P4304 [TJOI2013] 攻击装置](https://www.luogu.com.cn/problem/P4304) · 提高+/省选−
- [P1402 酒店之王](https://www.luogu.com.cn/problem/P1402) · 省选/NOI−
- [P2172 [国家集训队] 部落战争](https://www.luogu.com.cn/problem/P2172) · 省选/NOI−
- [P2445 [SDOI2005] 动物园](https://www.luogu.com.cn/problem/P2445) · 省选/NOI−
- [P2764 最小路径覆盖问题](https://www.luogu.com.cn/problem/P2764) · 省选/NOI−
- [P3209 [HNOI2010] 平面图判定](https://www.luogu.com.cn/problem/P3209) · 省选/NOI−
- [P3731 [HAOI2017] 新型城市化](https://www.luogu.com.cn/problem/P3731) · 省选/NOI−
- [P3967 [TJOI2014] 匹配](https://www.luogu.com.cn/problem/P3967) · 省选/NOI−
- [P4068 [SDOI2016] 数字配对](https://www.luogu.com.cn/problem/P4068) · 省选/NOI−
- [P1971 [NOI2011] 兔兔与蛋蛋游戏](https://www.luogu.com.cn/problem/P1971) · NOI/NOI+/CTSC
- [P4298 [CTSC2008] 祭祀](https://www.luogu.com.cn/problem/P4298) · NOI/NOI+/CTSC

**匈牙利算法**（20 题）

- [P2071 座位安排](https://www.luogu.com.cn/problem/P2071) · 普及+/提高−
- [P2756 飞行员配对方案问题](https://www.luogu.com.cn/problem/P2756) · 普及+/提高−
- [P1407 [国家集训队] 稳定婚姻](https://www.luogu.com.cn/problem/P1407) · 提高
- [P2055 [ZJOI2009] 假期的宿舍](https://www.luogu.com.cn/problem/P2055) · 提高
- [P2457 [SDOI2006] 仓库管理员的烦恼](https://www.luogu.com.cn/problem/P2457) · 提高
- [P2526 [SHOI2001] 小狗散步](https://www.luogu.com.cn/problem/P2526) · 提高
- [P1155 [NOIP 2008 提高组] 双栈排序](https://www.luogu.com.cn/problem/P1155) · 提高+/省选−
- [P2065 [TJOI2011] 卡片](https://www.luogu.com.cn/problem/P2065) · 提高+/省选−
- [P2763 试题库问题](https://www.luogu.com.cn/problem/P2763) · 提高+/省选−
- [P4014 分配问题](https://www.luogu.com.cn/problem/P4014) · 提高+/省选−
- [P1963 [NOI2009] 变换序列](https://www.luogu.com.cn/problem/P1963) · 省选/NOI−
- [P2175 小Z的游戏分队](https://www.luogu.com.cn/problem/P2175) · 省选/NOI−
- [P2423 [HEOI2012] 朋友圈](https://www.luogu.com.cn/problem/P2423) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P3231 [HNOI2013] 消毒](https://www.luogu.com.cn/problem/P3231) · 省选/NOI−
- [P3440 [POI 2006] SZK-Schools](https://www.luogu.com.cn/problem/P3440) · 省选/NOI−
- [P3882 [JLOI2008] 将军](https://www.luogu.com.cn/problem/P3882) · 省选/NOI−
- [P4055 [JSOI2009] 游戏](https://www.luogu.com.cn/problem/P4055) · 省选/NOI−
- [P4251 [SCOI2015] 小凸玩矩阵](https://www.luogu.com.cn/problem/P4251) · 省选/NOI−
- [P3236 [HNOI2014] 画框](https://www.luogu.com.cn/problem/P3236) · NOI/NOI+/CTSC

**二分图匹配**（20 题）

- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P3386 【模板】二分图最大匹配](https://www.luogu.com.cn/problem/P3386) · 普及+/提高−
- [P1525 [NOIP 2010 提高组] 关押罪犯](https://www.luogu.com.cn/problem/P1525) · 普及+/提高−
- [P1640 [SCOI2010] 连续攻击游戏](https://www.luogu.com.cn/problem/P1640) · 普及+/提高−
- [P1894 [USACO4.2] 完美的牛栏The Perfect Stall](https://www.luogu.com.cn/problem/P1894) · 普及+/提高−
- [P2071 座位安排](https://www.luogu.com.cn/problem/P2071) · 普及+/提高−
- [P2319 [HNOI2006] 超级英雄](https://www.luogu.com.cn/problem/P2319) · 普及+/提高−
- [P2756 飞行员配对方案问题](https://www.luogu.com.cn/problem/P2756) · 普及+/提高−
- [B3605 [图论与代数结构 401] 二分图匹配](https://www.luogu.com.cn/problem/B3605) · 普及+/提高−
- [P3033 [USACO11NOV] Cow Steeplechase G](https://www.luogu.com.cn/problem/P3033) · 提高
- [P1407 [国家集训队] 稳定婚姻](https://www.luogu.com.cn/problem/P1407) · 提高
- [P1559 运动员最佳匹配问题](https://www.luogu.com.cn/problem/P1559) · 提高
- [P4258 [WC2016] 挑战NPC](https://www.luogu.com.cn/problem/P4258) · 省选/NOI−
- [P6113 【模板】一般图最大匹配](https://www.luogu.com.cn/problem/P6113) · 省选/NOI−
- [P1263 [CEOI 2002] Royal guards](https://www.luogu.com.cn/problem/P1263) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−
- [P4134 [BJOI2012] 连连看](https://www.luogu.com.cn/problem/P4134) · 省选/NOI−
- [P14596 [COCI 2025/2026 #2] 比赛 / Natjecanje](https://www.luogu.com.cn/problem/P14596) · NOI/NOI+/CTSC
- [P15242 [NHSPC 2025] 神圣的连线仪式](https://www.luogu.com.cn/problem/P15242) · NOI/NOI+/CTSC
- [P18398 Luogu Academic](https://www.luogu.com.cn/problem/P18398) · NOI/NOI+/CTSC

#### 图论进阶

**最近公共祖先 LCA**（20 题）

- [P3019 [USACO11MAR] Meeting Place S](https://www.luogu.com.cn/problem/P3019) · 普及−
- [P2937 [USACO09JAN] Laserphones S](https://www.luogu.com.cn/problem/P2937) · 普及
- [P3884 [JLOI2009] 二叉树问题](https://www.luogu.com.cn/problem/P3884) · 普及
- [P2971 [USACO10HOL] Cow Politics G](https://www.luogu.com.cn/problem/P2971) · 普及+/提高−
- [P3258 [JLOI2014] 松鼠的新家](https://www.luogu.com.cn/problem/P3258) · 普及+/提高−
- [B4189 [中山市赛 2024] 树上开花](https://www.luogu.com.cn/problem/B4189) · 普及+/提高−
- [P4281 [AHOI2008] 紧急集合 / 聚会](https://www.luogu.com.cn/problem/P4281) · 普及+/提高−
- [B4339 [中山市赛 2023] 树的改造](https://www.luogu.com.cn/problem/B4339) · 普及+/提高−
- [P2416 泡芙](https://www.luogu.com.cn/problem/P2416) · 提高
- [P2783 有机化学之神偶尔会做作弊](https://www.luogu.com.cn/problem/P2783) · 提高
- [P3854 [TJOI2008] 通讯网破坏](https://www.luogu.com.cn/problem/P3854) · 提高
- [P4374 [USACO18OPEN] Disruption P](https://www.luogu.com.cn/problem/P4374) · 提高
- [P3533 [POI 2012] RAN-Rendezvous](https://www.luogu.com.cn/problem/P3533) · 提高+/省选−
- [P4180 [BJWC2010] 严格次小生成树](https://www.luogu.com.cn/problem/P4180) · 提高+/省选−
- [P4315 月下“毛景树”](https://www.luogu.com.cn/problem/P4315) · 提高+/省选−
- [P1600 [NOIP 2016 提高组] 天天爱跑步](https://www.luogu.com.cn/problem/P1600) · 省选/NOI−
- [P1852 [国家集训队] 跳跳棋](https://www.luogu.com.cn/problem/P1852) · 省选/NOI−
- [P3233 [HNOI2014] 世界树](https://www.luogu.com.cn/problem/P3233) · 省选/NOI−
- [P4172 [WC2006] 水管局长](https://www.luogu.com.cn/problem/P4172) · 省选/NOI−
- [P4297 [NOI2006] 网络收费](https://www.luogu.com.cn/problem/P4297) · NOI/NOI+/CTSC

**有向图强连通分量 SCC**（20 题）

- [P2194 HXY烧情侣](https://www.luogu.com.cn/problem/P2194) · 普及
- [P1793 跑步](https://www.luogu.com.cn/problem/P1793) · 普及
- [P1726 上白泽慧音](https://www.luogu.com.cn/problem/P1726) · 普及+/提高−
- [P2341 [USACO03FALL / HAOI2006] 受欢迎的牛 G](https://www.luogu.com.cn/problem/P2341) · 普及+/提高−
- [P2863 [USACO06JAN] The Cow Prom S](https://www.luogu.com.cn/problem/P2863) · 普及+/提高−
- [P4645 [COCI 2006/2007 #3] BICIKLI](https://www.luogu.com.cn/problem/P4645) · 普及+/提高−
- [P3388 【模板】割点](https://www.luogu.com.cn/problem/P3388) · 普及+/提高−
- [P5058 [ZJOI2004] 嗅探器](https://www.luogu.com.cn/problem/P5058) · 普及+/提高−
- [P2811 Protect the school](https://www.luogu.com.cn/problem/P2811) · 提高
- [P4782 【模板】2-SAT](https://www.luogu.com.cn/problem/P4782) · 提高
- [P9220 「TAOI-1」椎名真昼](https://www.luogu.com.cn/problem/P9220) · 提高
- [P3065 [USACO12DEC] First! G](https://www.luogu.com.cn/problem/P3065) · 提高
- [P3469 [POI 2008] BLO-Blockade](https://www.luogu.com.cn/problem/P3469) · 提高
- [P4652 [CEOI 2017] One-Way Streets](https://www.luogu.com.cn/problem/P4652) · 提高+/省选−
- [P4835 [JSOI2014] 学生选课](https://www.luogu.com.cn/problem/P4835) · 省选/NOI−
- [P9150 邮箱题](https://www.luogu.com.cn/problem/P9150) · 省选/NOI−
- [P3472 [POI 2008] MAF-Mafia](https://www.luogu.com.cn/problem/P3472) · 省选/NOI−
- [P4334 [COI 2007] Policija](https://www.luogu.com.cn/problem/P4334) · 省选/NOI−
- [P5163 WD与地图](https://www.luogu.com.cn/problem/P5163) · NOI/NOI+/CTSC
- [P5180 【模板】支配树](https://www.luogu.com.cn/problem/P5180) · NOI/NOI+/CTSC

**无向图双连通分量 BCC**（20 题）

- [B3610 [图论与代数结构 801] 无向图的块](https://www.luogu.com.cn/problem/B3610) · 普及+/提高−
- [P8435 【模板】点双连通分量](https://www.luogu.com.cn/problem/P8435) · 普及+/提高−
- [P11022 「LAOI-6」Yet Another Graph Coloration Problem](https://www.luogu.com.cn/problem/P11022) · 普及+/提高−
- [P2247 SAC#1 - ACOJ云评测计划](https://www.luogu.com.cn/problem/P2247) · 提高
- [P3225 [ICPC 2011 WF / HNOI2012] 矿场搭建](https://www.luogu.com.cn/problem/P3225) · 提高
- [P5234 [JSOI2012] 越狱老虎桥](https://www.luogu.com.cn/problem/P5234) · 提高
- [P9424 [蓝桥杯 2023 国 B] 删边问题](https://www.luogu.com.cn/problem/P9424) · 提高
- [P12954 [GCJ Farewell Round #2] Railroad Maintenance](https://www.luogu.com.cn/problem/P12954) · 提高
- [P4630 [APIO2018] 铁人两项](https://www.luogu.com.cn/problem/P4630) · 提高+/省选−
- [P10779 BZOJ4316 小 C 的独立集](https://www.luogu.com.cn/problem/P10779) · 提高+/省选−
- [P4082 [USACO17DEC] Push a Box P](https://www.luogu.com.cn/problem/P4082) · 省选/NOI−
- [P4606 [SDOI2018] 战略游戏](https://www.luogu.com.cn/problem/P4606) · 省选/NOI−
- [P9829 [ICPC 2020 Shanghai R] Traveling Merchant](https://www.luogu.com.cn/problem/P9829) · 省选/NOI−
- [P11102 [ROI 2022] 搬货 (Day 2)](https://www.luogu.com.cn/problem/P11102) · 省选/NOI−
- [P12584 「KTSC 2019 R1」产油国](https://www.luogu.com.cn/problem/P12584) · 省选/NOI−
- [P12746 [POI 2016 R3] 非凡旅行 Amusing journeys](https://www.luogu.com.cn/problem/P12746) · 省选/NOI−
- [P16352 「Gensokyo OI Round 1」雨后长虹](https://www.luogu.com.cn/problem/P16352) · 省选/NOI−
- [P4499 [CTSC2011] 无穷图的桥](https://www.luogu.com.cn/problem/P4499) · NOI/NOI+/CTSC
- [P10809 [LMXOI Round 2] Nirvana](https://www.luogu.com.cn/problem/P10809) · NOI/NOI+/CTSC
- [P12307 [ICPC 2022 WF] 动物园管理](https://www.luogu.com.cn/problem/P12307) · NOI/NOI+/CTSC

**欧拉回路与欧拉路径**（20 题）

- [P2731 [USACO3.3] 骑马修栅栏 Riding the Fences](https://www.luogu.com.cn/problem/P2731) · 普及+/提高−
- [P4038 [CERC 1995] John's Trip](https://www.luogu.com.cn/problem/P4038) · 普及+/提高−
- [P7771 【模板】欧拉路径](https://www.luogu.com.cn/problem/P7771) · 普及+/提高−
- [P10777 BZOJ3706 反色刷](https://www.luogu.com.cn/problem/P10777) · 普及+/提高−
- [P12414 「YLLOI-R1-T3」一路向北](https://www.luogu.com.cn/problem/P12414) · 普及+/提高−
- [P14051 [SDCPC 2019] Triangle City](https://www.luogu.com.cn/problem/P14051) · 普及+/提高−
- [P7796 [COCI 2014/2015 #7] POLICE](https://www.luogu.com.cn/problem/P7796) · 提高
- [P3443 [POI 2006] LIS-The Postman](https://www.luogu.com.cn/problem/P3443) · 省选/NOI−
- [P3511 [POI 2010] MOS-Bridges](https://www.luogu.com.cn/problem/P3511) · 省选/NOI−
- [P8326 [COCI 2021/2022 #5] Fliper](https://www.luogu.com.cn/problem/P8326) · 省选/NOI−
- [P9731 [CEOI 2023] Balance](https://www.luogu.com.cn/problem/P9731) · 省选/NOI−
- [P10873 [COTS 2022] 帽子 Šeširi](https://www.luogu.com.cn/problem/P10873) · 省选/NOI−
- [P13003 [GCJ 2022 Finals] Slide Parade](https://www.luogu.com.cn/problem/P13003) · 省选/NOI−
- [P15869 【MX-X26-T5】「Cfz Round 7」anybody can finds love (expect you)](https://www.luogu.com.cn/problem/P15869) · 省选/NOI−
- [P16832 【MX-X29-T3】『FeOI-6』肖肖乐](https://www.luogu.com.cn/problem/P16832) · 省选/NOI−
- [P4708 画画](https://www.luogu.com.cn/problem/P4708) · NOI/NOI+/CTSC
- [P6168 [IOI 2016] railroad](https://www.luogu.com.cn/problem/P6168) · NOI/NOI+/CTSC
- [P6305 [eJOI 2018] 循环排序](https://www.luogu.com.cn/problem/P6305) · NOI/NOI+/CTSC
- [P7531 [USACO21OPEN] Routing Schemes P](https://www.luogu.com.cn/problem/P7531) · NOI/NOI+/CTSC
- [P15651 [省选联考 2026] 夜空](https://www.luogu.com.cn/problem/P15651) · NOI/NOI+/CTSC

#### 网络流

**最大流：模板**（20 题）

- [P1343 地震逃生](https://www.luogu.com.cn/problem/P1343) · 提高+/省选−
- [P1361 小M的作物](https://www.luogu.com.cn/problem/P1361) · 提高+/省选−
- [P2057 [SHOI2007] 善意的投票 / [JLOI2010] 冠军调查](https://www.luogu.com.cn/problem/P2057) · 提高+/省选−
- [P2472 [SCOI2007] 蜥蜴](https://www.luogu.com.cn/problem/P2472) · 提高+/省选−
- [P2598 [ZJOI2009] 狼和羊的故事](https://www.luogu.com.cn/problem/P2598) · 提高+/省选−
- [P2765 魔术球问题](https://www.luogu.com.cn/problem/P2765) · 提高+/省选−
- [P2891 [USACO07OPEN] Dining G](https://www.luogu.com.cn/problem/P2891) · 提高+/省选−
- [P1231 教辅的组成](https://www.luogu.com.cn/problem/P1231) · 省选/NOI−
- [P1264 [ICPC 2002 Taejon R] K-联赛](https://www.luogu.com.cn/problem/P1264) · 省选/NOI−
- [P1791 [国家集训队] 人员雇佣](https://www.luogu.com.cn/problem/P1791) · 省选/NOI−
- [P2045 方格取数加强版](https://www.luogu.com.cn/problem/P2045) · 省选/NOI−
- [P2053 [SCOI2007] 修车](https://www.luogu.com.cn/problem/P2053) · 省选/NOI−
- [P2469 [SDOI2010] 星际竞速](https://www.luogu.com.cn/problem/P2469) · 省选/NOI−
- [P2604 [ZJOI2010] 网络扩容](https://www.luogu.com.cn/problem/P2604) · 省选/NOI−
- [P2762 太空飞行计划问题](https://www.luogu.com.cn/problem/P2762) · 省选/NOI−
- [P2805 [NOI2009] 植物大战僵尸](https://www.luogu.com.cn/problem/P2805) · 省选/NOI−
- [P2823 时间表](https://www.luogu.com.cn/problem/P2823) · 省选/NOI−
- [P2944 [USACO09MAR] Earthquake Damage 2 G](https://www.luogu.com.cn/problem/P2944) · 省选/NOI−
- [P2099 [NOI2007] 调兵遣将](https://www.luogu.com.cn/problem/P2099) · NOI/NOI+/CTSC
- [P2494 [SDOI2011] 保密](https://www.luogu.com.cn/problem/P2494) · NOI/NOI+/CTSC

**最大流：二分图匹配、上下界、多源汇、拆点**（20 题）

- [P5258 [JSOI2013] 旅行时的困惑](https://www.luogu.com.cn/problem/P5258) · 提高
- [P1345 [USACO5.4] 奶牛的电信 Telecowmunication](https://www.luogu.com.cn/problem/P1345) · 提高+/省选−
- [P2402 奶牛隐藏](https://www.luogu.com.cn/problem/P2402) · 提高+/省选−
- [P2740 [USACO4.2] 草地排水 Drainage Ditches](https://www.luogu.com.cn/problem/P2740) · 提高+/省选−
- [P2936 [USACO09JAN] Total Flow S](https://www.luogu.com.cn/problem/P2936) · 提高+/省选−
- [P1251 餐巾计划问题](https://www.luogu.com.cn/problem/P1251) · 省选/NOI−
- [P2050 [NOI2012] 美食节](https://www.luogu.com.cn/problem/P2050) · 省选/NOI−
- [P2223 [HNOI2001] 软件开发](https://www.luogu.com.cn/problem/P2223) · 省选/NOI−
- [P2570 [ZJOI2010] 贪吃的老鼠](https://www.luogu.com.cn/problem/P2570) · 省选/NOI−
- [P2770 航空路线问题](https://www.luogu.com.cn/problem/P2770) · 省选/NOI−
- [P2857 [USACO06FEB] Steady Cow Assignment G](https://www.luogu.com.cn/problem/P2857) · 省选/NOI−
- [P3980 [NOI2008] 志愿者招募](https://www.luogu.com.cn/problem/P3980) · 省选/NOI−
- [P4043 [AHOI2014/JSOI2014] 支线剧情](https://www.luogu.com.cn/problem/P4043) · 省选/NOI−
- [P4553 80 人环游世界](https://www.luogu.com.cn/problem/P4553) · 省选/NOI−
- [P5192 Shoot the Bullet | 东方文花帖](https://www.luogu.com.cn/problem/P5192) · 省选/NOI−
- [P13153 [GCJ 2018 Finals] Jurisdiction Restrictions](https://www.luogu.com.cn/problem/P13153) · 省选/NOI−
- [P14579 【模板】有源汇上下界最大流](https://www.luogu.com.cn/problem/P14579) · 省选/NOI−
- [P14580 【模板】有源汇上下界最小流](https://www.luogu.com.cn/problem/P14580) · 省选/NOI−
- [P2304 [NOI2015] 小园丁与老司机](https://www.luogu.com.cn/problem/P2304) · NOI/NOI+/CTSC
- [P4486 [BJWC2018] Kakuro](https://www.luogu.com.cn/problem/P4486) · NOI/NOI+/CTSC

**最小割：模板与直接应用**（20 题）

- [P1935 [国家集训队] 圈地计划](https://www.luogu.com.cn/problem/P1935) · 普及+/提高−
- [P7171 [COCI 2020/2021 #3] Selotejp](https://www.luogu.com.cn/problem/P7171) · 提高
- [P4662 [BalticOI 2008] 黑手党 (Day0)](https://www.luogu.com.cn/problem/P4662) · 提高+/省选−
- [P8619 [蓝桥杯 2014 国 B] 殖民地](https://www.luogu.com.cn/problem/P8619) · 提高+/省选−
- [P2046 [NOI2010] 海拔](https://www.luogu.com.cn/problem/P2046) · 省选/NOI−
- [P3260 [JLOI2014] 镜面通道](https://www.luogu.com.cn/problem/P3260) · 省选/NOI−
- [P3329 [ZJOI2011] 最小割](https://www.luogu.com.cn/problem/P3329) · 省选/NOI−
- [P3749 [六省联考 2017] 寿司餐厅](https://www.luogu.com.cn/problem/P3749) · 省选/NOI−
- [P3973 [TJOI2015] 线性代数](https://www.luogu.com.cn/problem/P3973) · 省选/NOI−
- [P4123 [CQOI2016] 不同的最小割](https://www.luogu.com.cn/problem/P4123) · 省选/NOI−
- [P4174 [NOI2006] 最大获利](https://www.luogu.com.cn/problem/P4174) · 省选/NOI−
- [P4210 土地划分](https://www.luogu.com.cn/problem/P4210) · 省选/NOI−
- [P4412 [SHOI2004] 最小生成树](https://www.luogu.com.cn/problem/P4412) · 省选/NOI−
- [P4897 【模板】最小割树（Gomory-Hu Tree）](https://www.luogu.com.cn/problem/P4897) · 省选/NOI−
- [P5996 [PA 2014] Muzeum](https://www.luogu.com.cn/problem/P5996) · 省选/NOI−
- [P7233 [JSOI2014] 电信网络](https://www.luogu.com.cn/problem/P7233) · 省选/NOI−
- [P8215 [THUPC 2022 初赛] 分组作业](https://www.luogu.com.cn/problem/P8215) · 省选/NOI−
- [P13226 [GCJ 2015 #2] Bilingual](https://www.luogu.com.cn/problem/P13226) · 省选/NOI−
- [P18157 [NWERC 2026] Fighting Food Waste](https://www.luogu.com.cn/problem/P18157) · 省选/NOI−
- [P6158 封锁](https://www.luogu.com.cn/problem/P6158) · NOI/NOI+/CTSC

**最小割：闭合图、密度子图、覆盖集、独立集**（20 题）

- [P3931 SAC E#1 - 一道难题 Tree](https://www.luogu.com.cn/problem/P3931) · 普及+/提高−
- [P1344 [USACO4.4] 追查坏牛奶 Pollutant Control](https://www.luogu.com.cn/problem/P1344) · 提高+/省选−
- [P5039 [SHOI2010] 最小生成树](https://www.luogu.com.cn/problem/P5039) · 提高+/省选−
- [P5632 【模板】Stoer-Wagner](https://www.luogu.com.cn/problem/P5632) · 提高+/省选−
- [P1646 [国家集训队] happiness](https://www.luogu.com.cn/problem/P1646) · 省选/NOI−
- [P3227 [HNOI2013] 切糕](https://www.luogu.com.cn/problem/P3227) · 省选/NOI−
- [P3308 [SDOI2014] LIS](https://www.luogu.com.cn/problem/P3308) · 省选/NOI−
- [P3410 拍照](https://www.luogu.com.cn/problem/P3410) · 省选/NOI−
- [P3866 [TJOI2009] 战争游戏](https://www.luogu.com.cn/problem/P3866) · 省选/NOI−
- [P3872 [TJOI2010] 电影迷](https://www.luogu.com.cn/problem/P3872) · 省选/NOI−
- [P4126 [AHOI2009] 最小割](https://www.luogu.com.cn/problem/P4126) · 省选/NOI−
- [P4177 [CEOI 2008] order](https://www.luogu.com.cn/problem/P4177) · 省选/NOI−
- [P4214 [CERC2015] Juice Junctions](https://www.luogu.com.cn/problem/P4214) · 省选/NOI−
- [P4313 文理分科](https://www.luogu.com.cn/problem/P4313) · 省选/NOI−
- [P4474 王者之剑](https://www.luogu.com.cn/problem/P4474) · 省选/NOI−
- [P5934 [清华集训 2012] 最小生成树](https://www.luogu.com.cn/problem/P5934) · 省选/NOI−
- [P6054 [RC-02] 开门大吉](https://www.luogu.com.cn/problem/P6054) · 省选/NOI−
- [P7916 [CSP-S 2021] 交通规划](https://www.luogu.com.cn/problem/P7916) · 省选/NOI−
- [P9879 [EC Final 2021] Check Pattern is Good](https://www.luogu.com.cn/problem/P9879) · 省选/NOI−
- [P3756 [CQOI2017] 老C的方块](https://www.luogu.com.cn/problem/P3756) · NOI/NOI+/CTSC

**费用流：模板与直接应用**（20 题）

- [P1006 [NOIP 2008 提高组] 传纸条](https://www.luogu.com.cn/problem/P1006) · 普及+/提高−
- [P4016 负载平衡问题](https://www.luogu.com.cn/problem/P4016) · 普及+/提高−
- [P4329 [COCI 2006/2007 #1] Bond](https://www.luogu.com.cn/problem/P4329) · 普及+/提高−
- [P3381 【模板】最小费用最大流](https://www.luogu.com.cn/problem/P3381) · 提高+/省选−
- [P4009 汽车加油行驶问题](https://www.luogu.com.cn/problem/P4009) · 提高+/省选−
- [P4013 数字梯形问题](https://www.luogu.com.cn/problem/P4013) · 提高+/省选−
- [P4307 [JSOI2009] 球队收益 / 球队预算](https://www.luogu.com.cn/problem/P4307) · 提高+/省选−
- [P2974 [USACO10HOL] Cow War G](https://www.luogu.com.cn/problem/P2974) · 省选/NOI−
- [P3159 [CQOI2012] 交换棋子](https://www.luogu.com.cn/problem/P3159) · 省选/NOI−
- [P3356 火星探险问题](https://www.luogu.com.cn/problem/P3356) · 省选/NOI−
- [P3358 最长 k 可重区间集问题](https://www.luogu.com.cn/problem/P3358) · 省选/NOI−
- [P3705 [SDOI2017] 新生舞会](https://www.luogu.com.cn/problem/P3705) · 省选/NOI−
- [P3965 [TJOI2013] 循环格](https://www.luogu.com.cn/problem/P3965) · 省选/NOI−
- [P4142 洞穴遇险](https://www.luogu.com.cn/problem/P4142) · 省选/NOI−
- [P4311 士兵占领](https://www.luogu.com.cn/problem/P4311) · 省选/NOI−
- [P4452 [国家集训队] 航班安排](https://www.luogu.com.cn/problem/P4452) · 省选/NOI−
- [P4968 逃生之路](https://www.luogu.com.cn/problem/P4968) · 省选/NOI−
- [P4003 [清华集训 2017] 无限之环](https://www.luogu.com.cn/problem/P4003) · NOI/NOI+/CTSC
- [P4249 [WC2007] 剪刀石头布](https://www.luogu.com.cn/problem/P4249) · NOI/NOI+/CTSC
- [P5331 [SNOI2019] 通信](https://www.luogu.com.cn/problem/P5331) · NOI/NOI+/CTSC

**费用流：最优匹配、最大权不相交路径、网格图、上下界**（20 题）

- [P2517 [HAOI2010] 订货](https://www.luogu.com.cn/problem/P2517) · 普及+/提高−
- [P1484 种树](https://www.luogu.com.cn/problem/P1484) · 提高
- [P2153 [SDOI2009] 晨跑](https://www.luogu.com.cn/problem/P2153) · 提高+/省选−
- [B3608 [图论与代数结构 601] 最小费用最大流](https://www.luogu.com.cn/problem/B3608) · 提高+/省选−
- [P2488 [SDOI2011] 工作安排](https://www.luogu.com.cn/problem/P2488) · 省选/NOI−
- [P3296 [SDOI2013] 刺客信条](https://www.luogu.com.cn/problem/P3296) · 省选/NOI−
- [P3357 最长 k 可重线段集问题](https://www.luogu.com.cn/problem/P3357) · 省选/NOI−
- [P3529 [POI 2011] PRO-Programming Contest](https://www.luogu.com.cn/problem/P3529) · 省选/NOI−
- [P4209 学习小组](https://www.luogu.com.cn/problem/P4209) · 省选/NOI−
- [P4843 清理雪道](https://www.luogu.com.cn/problem/P4843) · 省选/NOI−
- [P5814 [CTSC2001] 终极情报网](https://www.luogu.com.cn/problem/P5814) · 省选/NOI−
- [P3837 [IOI 2017] Wiring](https://www.luogu.com.cn/problem/P3837) · 省选/NOI−
- [P6122 [NEERC 2016] Mole Tunnels](https://www.luogu.com.cn/problem/P6122) · 省选/NOI−
- [P15634 [2019 KAIST RUN Spring] Eat Economically](https://www.luogu.com.cn/problem/P15634) · 省选/NOI−
- [P17546 [JAG 2026 Summer Camp #2] Vibe Coding](https://www.luogu.com.cn/problem/P17546) · 省选/NOI−
- [P4542 [ZJOI2011] 营救皮卡丘](https://www.luogu.com.cn/problem/P4542) · NOI/NOI+/CTSC
- [P3826 [NOI2017] 蔬菜](https://www.luogu.com.cn/problem/P3826) · NOI/NOI+/CTSC
- [P5470 [NOI2019] 序列](https://www.luogu.com.cn/problem/P5470) · NOI/NOI+/CTSC
- [P13331 [GCJ 2012 #3] Lost Password](https://www.luogu.com.cn/problem/P13331) · NOI/NOI+/CTSC
- [P17851 「RiOI-(-2)」houran 和芒果 / [ROI 2026 Day1] 泰莫利亚的调查 加强版](https://www.luogu.com.cn/problem/P17851) · NOI/NOI+/CTSC

#### 图论其他专题

**2-SAT**（20 题）

- [P9869 [NOIP2023] 三值逻辑](https://www.luogu.com.cn/problem/P9869) · 普及+/提高−
- [P5543 [USACO19FEB] The Great Revegetation S](https://www.luogu.com.cn/problem/P5543) · 普及+/提高−
- [P3007 [USACO11JAN] The Continental Cowngress G](https://www.luogu.com.cn/problem/P3007) · 提高
- [P4171 [JSOI2010] 满汉全席](https://www.luogu.com.cn/problem/P4171) · 提高
- [P5782 [POI 2001 R2] 和平委员会](https://www.luogu.com.cn/problem/P5782) · 提高
- [P10969 Katu Puzzle](https://www.luogu.com.cn/problem/P10969) · 提高
- [P3513 [POI 2011] KON-Conspiracy](https://www.luogu.com.cn/problem/P3513) · 提高+/省选−
- [P5297 [北京省选集训2019] 完美塔防](https://www.luogu.com.cn/problem/P5297) · 省选/NOI−
- [P6378 [PA 2010] Riddle](https://www.luogu.com.cn/problem/P6378) · 省选/NOI−
- [P6898 [ICPC 2014 WF] Metal Processing Plant](https://www.luogu.com.cn/problem/P6898) · 省选/NOI−
- [P6965 [NEERC 2016] Binary Code](https://www.luogu.com.cn/problem/P6965) · 省选/NOI−
- [P7477 「C.E.L.U-02」划分可重集](https://www.luogu.com.cn/problem/P7477) · 省选/NOI−
- [P13173 [GCJ 2017 #2] Beaming With Joy](https://www.luogu.com.cn/problem/P13173) · 省选/NOI−
- [P13583 [NWRRC 2023] Colorful Village](https://www.luogu.com.cn/problem/P13583) · 省选/NOI−
- [P5332 [JSOI2019] 精准预测](https://www.luogu.com.cn/problem/P5332) · NOI/NOI+/CTSC
- [P7216 [JOISC 2020] 美味しい美味しいハンバーグ](https://www.luogu.com.cn/problem/P7216) · NOI/NOI+/CTSC
- [P9139 [THUPC 2023 初赛] 喵了个喵 II](https://www.luogu.com.cn/problem/P9139) · NOI/NOI+/CTSC
- [P10545 [THUPC 2024 决赛] 机器人](https://www.luogu.com.cn/problem/P10545) · NOI/NOI+/CTSC
- [P14792 [NERC 2025] Knit the Grid](https://www.luogu.com.cn/problem/P14792) · NOI/NOI+/CTSC
- [P15327 【MX-X24-T8】「RiOI-7」Lunarian](https://www.luogu.com.cn/problem/P15327) · NOI/NOI+/CTSC

**朱刘算法**（20 题）

- [B3603 [图论与代数结构 301] 最短树问题_1](https://www.luogu.com.cn/problem/B3603) · 普及−
- [P2847 [USACO16DEC] Moocast G](https://www.luogu.com.cn/problem/P2847) · 普及
- [P1111 修复公路](https://www.luogu.com.cn/problem/P1111) · 普及
- [P1194 买礼物](https://www.luogu.com.cn/problem/P1194) · 普及
- [P1195 口袋的天空](https://www.luogu.com.cn/problem/P1195) · 普及
- [P1396 营救](https://www.luogu.com.cn/problem/P1396) · 普及
- [P1546 [USACO3.1] 最短网络 Agri-Net](https://www.luogu.com.cn/problem/P1546) · 普及
- [P1547 [USACO05MAR] Out of Hay S](https://www.luogu.com.cn/problem/P1547) · 普及
- [P1550 [USACO08OCT] Watering Hole G](https://www.luogu.com.cn/problem/P1550) · 普及
- [P1661 扩散](https://www.luogu.com.cn/problem/P1661) · 普及
- [P1669 [USACO04DEC] Bad Cowtractors S](https://www.luogu.com.cn/problem/P1669) · 普及
- [P1902 刺杀大使](https://www.luogu.com.cn/problem/P1902) · 普及
- [P1991 无线通讯网](https://www.luogu.com.cn/problem/P1991) · 普及
- [P2121 拆地毯](https://www.luogu.com.cn/problem/P2121) · 普及
- [P2126 Mzc家中的男家丁](https://www.luogu.com.cn/problem/P2126) · 普及
- [P2212 [USACO14MAR] Watering the Fields S](https://www.luogu.com.cn/problem/P2212) · 普及
- [P2330 [SCOI2005] 繁忙的都市](https://www.luogu.com.cn/problem/P2330) · 普及
- [P2504 [HAOI2006] 聪明的猴子](https://www.luogu.com.cn/problem/P2504) · 普及
- [P1370 Charlie 的云笔记序列](https://www.luogu.com.cn/problem/P1370) · 提高
- [P3037 [USACO11DEC] Simplifying the Farm G](https://www.luogu.com.cn/problem/P3037) · 省选/NOI−

**Prüfer 编码**（19 题）

- [P4981 父子](https://www.luogu.com.cn/problem/P4981) · 普及
- [P4430 小猴打架](https://www.luogu.com.cn/problem/P4430) · 普及+/提高−
- [P9619 生成树](https://www.luogu.com.cn/problem/P9619) · 普及+/提高−
- [P2290 [HNOI2004] 树的计数](https://www.luogu.com.cn/problem/P2290) · 提高
- [P2817 宋荣子的城堡](https://www.luogu.com.cn/problem/P2817) · 提高
- [P6086 【模板】Prüfer（Prufer）序列](https://www.luogu.com.cn/problem/P6086) · 提高
- [P2624 [HNOI2008] 明明的烦恼](https://www.luogu.com.cn/problem/P2624) · 省选/NOI−
- [P4738 [CERC2017] Cumulative Code](https://www.luogu.com.cn/problem/P4738) · 省选/NOI−
- [P5219 无聊的水题 I](https://www.luogu.com.cn/problem/P5219) · 省选/NOI−
- [P11039 【MX-X3-T6】「RiOI-4」TECHNOPOLIS 2085](https://www.luogu.com.cn/problem/P11039) · 省选/NOI−
- [P12355 「HCOI-R2」巡回演出](https://www.luogu.com.cn/problem/P12355) · 省选/NOI−
- [P12939 [NERC 2019] Foolprüf Security](https://www.luogu.com.cn/problem/P12939) · 省选/NOI−
- [P14587 [LNCPC 2025] 广义菊花图计数](https://www.luogu.com.cn/problem/P14587) · 省选/NOI−
- [P17608 「RiOI-8」沢渡 ココ](https://www.luogu.com.cn/problem/P17608) · 省选/NOI−
- [P17624 [qaswed12 OI R1] BrrTree](https://www.luogu.com.cn/problem/P17624) · 省选/NOI−
- [P4002 [清华集训 2017] 生成树计数](https://www.luogu.com.cn/problem/P4002) · NOI/NOI+/CTSC
- [P9535 [YsOI2023] 连通图计数](https://www.luogu.com.cn/problem/P9535) · NOI/NOI+/CTSC
- [P17472 [ICPC 2018 Jiaozuo R] Shortest Paths on Random Forests](https://www.luogu.com.cn/problem/P17472) · NOI/NOI+/CTSC
- [P17803 [CXOI2026] 永远都要在一起](https://www.luogu.com.cn/problem/P17803) · NOI/NOI+/CTSC

### 4 数学知识（439 题）

#### 数论

**筛质数**（20 题）

- [P1304 哥德巴赫猜想](https://www.luogu.com.cn/problem/P1304) · 入门
- [P2563 [AHOI2001] 质数和分解](https://www.luogu.com.cn/problem/P2563) · 普及−
- [B3939 [GESP样题 四级] 绝对素数](https://www.luogu.com.cn/problem/B3939) · 普及−
- [B4587 [CSP-X 2026 河南] 质数数组 / prime](https://www.luogu.com.cn/problem/B4587) · 普及−
- [P2926 [USACO08DEC] Patting Heads S](https://www.luogu.com.cn/problem/P2926) · 普及
- [B4398 [蓝桥杯青少年组国赛 2025] 第三题](https://www.luogu.com.cn/problem/B4398) · 普及
- [P7960 [NOIP2021] 报数](https://www.luogu.com.cn/problem/P7960) · 普及
- [P18113 [入门赛 #54] 分装种子](https://www.luogu.com.cn/problem/P18113) · 普及
- [P3927 SAC E#1 - 一道中档题 Factorial](https://www.luogu.com.cn/problem/P3927) · 普及+/提高−
- [P1574 超级数](https://www.luogu.com.cn/problem/P1574) · 提高
- [P4454 [CQOI2018] 破解D-H协议](https://www.luogu.com.cn/problem/P4454) · 提高
- [P15742 [JAG 2024 Summer Camp #2] Noncoprime Subsequences](https://www.luogu.com.cn/problem/P15742) · 提高
- [P3702 [SDOI2017] 序列计数](https://www.luogu.com.cn/problem/P3702) · 提高+/省选−
- [P17904 白沙的水族馆（normal version）](https://www.luogu.com.cn/problem/P17904) · 提高+/省选−
- [P4111 [HEOI2015] 小 Z 的房间](https://www.luogu.com.cn/problem/P4111) · 省选/NOI−
- [P4718 【模板】Pollard-Rho](https://www.luogu.com.cn/problem/P4718) · 省选/NOI−
- [P5325 【模板】Min_25 筛](https://www.luogu.com.cn/problem/P5325) · 省选/NOI−
- [P18374 [WHFPC 2026] 灵魂契约](https://www.luogu.com.cn/problem/P18374) · 省选/NOI−
- [P5438 【XR-2】记忆](https://www.luogu.com.cn/problem/P5438) · NOI/NOI+/CTSC
- [P16637 春季限定独立集问题](https://www.luogu.com.cn/problem/P16637) · NOI/NOI+/CTSC

**分解质因数**（20 题）

- [B2085 第 n 小的质数](https://www.luogu.com.cn/problem/B2085) · 入门
- [P2626 斐波那契数列（升级版）](https://www.luogu.com.cn/problem/P2626) · 普及−
- [P3912 素数个数](https://www.luogu.com.cn/problem/P3912) · 普及−
- [B4158 [BCSP-X 2024 12 月小学高年级组] 质数补全](https://www.luogu.com.cn/problem/B4158) · 普及−
- [B3801 [NICA #1] 乘只因](https://www.luogu.com.cn/problem/B3801) · 普及
- [B4463 [海淀区入门组 2025] 素数和回文数](https://www.luogu.com.cn/problem/B4463) · 普及
- [B3929 [GESP202312 五级] 小杨的幸运数](https://www.luogu.com.cn/problem/B3929) · 普及
- [P17312 [入门赛 #51] 千秋的质数定义比较不一般](https://www.luogu.com.cn/problem/P17312) · 普及
- [P4446 [AHOI2018初中组] 根式化简](https://www.luogu.com.cn/problem/P4446) · 普及+/提高−
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P3200 [HNOI2009] 有趣的数列](https://www.luogu.com.cn/problem/P3200) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P3747 [六省联考 2017] 相逢是问候](https://www.luogu.com.cn/problem/P3747) · 提高+/省选−
- [P2150 [NOI2015] 寿司晚宴](https://www.luogu.com.cn/problem/P2150) · 省选/NOI−
- [P4000 斐波那契数列](https://www.luogu.com.cn/problem/P4000) · 省选/NOI−
- [P4714 「数学」约数个数和](https://www.luogu.com.cn/problem/P4714) · 省选/NOI−
- [P5106 dkw的lcm](https://www.luogu.com.cn/problem/P5106) · 省选/NOI−
- [P3923 大学数学题](https://www.luogu.com.cn/problem/P3923) · NOI/NOI+/CTSC
- [P5285 [十二省联考 2019] 骗分过样例](https://www.luogu.com.cn/problem/P5285) · NOI/NOI+/CTSC
- [P15367 秋季限定生成树问题](https://www.luogu.com.cn/problem/P15367) · NOI/NOI+/CTSC

**约数个数与约数**（20 题）

- [P1888 三角函数](https://www.luogu.com.cn/problem/P1888) · 入门
- [P1372 又是毕业季I](https://www.luogu.com.cn/problem/P1372) · 普及−
- [P4057 [Code+#1] 晨跑](https://www.luogu.com.cn/problem/P4057) · 普及−
- [P9484 「LAOI-1」GCD](https://www.luogu.com.cn/problem/P9484) · 普及−
- [P4549 【模板】裴蜀定理](https://www.luogu.com.cn/problem/P4549) · 普及
- [P10443 「MYOI-R3」消消乐](https://www.luogu.com.cn/problem/P10443) · 普及
- [P14138 「SFMOI Round II」Strange Reflex Game](https://www.luogu.com.cn/problem/P14138) · 普及
- [P3166 [CQOI2014] 数三角形](https://www.luogu.com.cn/problem/P3166) · 普及+/提高−
- [P11753 [COCI 2024/2025 #5] 塔楼 / Tornjevi](https://www.luogu.com.cn/problem/P11753) · 普及+/提高−
- [P2231 [HNOI2002] 跳蚤](https://www.luogu.com.cn/problem/P2231) · 提高
- [P3579 [POI 2014] PAN-Solar Panels](https://www.luogu.com.cn/problem/P3579) · 提高
- [P6810 「MCOI-02」Convex Hull 凸包](https://www.luogu.com.cn/problem/P6810) · 提高
- [P10496 [ICPC-Hefei 2008 Online] The Luckiest Number](https://www.luogu.com.cn/problem/P10496) · 提高
- [P2522 [HAOI2011] Problem b](https://www.luogu.com.cn/problem/P2522) · 提高+/省选−
- [P12579 [UOI 2021] 哥萨克与 GCD](https://www.luogu.com.cn/problem/P12579) · 提高+/省选−
- [P2284 [HNOI2003] 密室之门](https://www.luogu.com.cn/problem/P2284) · 省选/NOI−
- [P3421 [POI 2005] SKO-Knights](https://www.luogu.com.cn/problem/P3421) · 省选/NOI−
- [P6624 [省选联考 2020 A 卷] 作业题](https://www.luogu.com.cn/problem/P6624) · 省选/NOI−
- [P8058 [BalkanOI 2003] Farey 序列](https://www.luogu.com.cn/problem/P8058) · 省选/NOI−
- [P11566 【MX-X7-T7】[LSOT-3] 魔女与推理的轮舞曲](https://www.luogu.com.cn/problem/P11566) · NOI/NOI+/CTSC

**欧拉函数**（20 题）

- [P14640 【OIMO Round 1】校验](https://www.luogu.com.cn/problem/P14640) · 普及
- [P5746 [NOI2002] 机器人M号](https://www.luogu.com.cn/problem/P5746) · 普及+/提高−
- [P13880 [蓝桥杯 2023 省 Java A] 互质数的个数](https://www.luogu.com.cn/problem/P13880) · 普及+/提高−
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P8670 [蓝桥杯 2018 国 B] 矩阵求和](https://www.luogu.com.cn/problem/P8670) · 提高
- [P12620 [ICPC 2025 NAC] A Totient Quotient](https://www.luogu.com.cn/problem/P12620) · 提高
- [P17433 [LBA-OI R5 C] 卿即终解](https://www.luogu.com.cn/problem/P17433) · 提高
- [P3934 [Ynoi Easy Round 2016] 炸脖龙 I](https://www.luogu.com.cn/problem/P3934) · 提高+/省选−
- [P4139 上帝与集合的正确用法](https://www.luogu.com.cn/problem/P4139) · 提高+/省选−
- [P10636 BZOJ3518 点组计数](https://www.luogu.com.cn/problem/P10636) · 提高+/省选−
- [P2480 [SDOI2010] 古代猪文](https://www.luogu.com.cn/problem/P2480) · 省选/NOI−
- [P4270 [USACO18FEB] Cow Gymnasts P](https://www.luogu.com.cn/problem/P4270) · 省选/NOI−
- [P4980 【模板】Pólya（Polya）定理](https://www.luogu.com.cn/problem/P4980) · 省选/NOI−
- [P13568 [CCPC 2024 重庆站] 乘积，欧拉函数，求和](https://www.luogu.com.cn/problem/P13568) · 省选/NOI−
- [P13769 [CERC 2021] Lines in a grid](https://www.luogu.com.cn/problem/P13769) · 省选/NOI−
- [P17118 [Algo Beat 009 & MROI-R1] ERESHKIGAL](https://www.luogu.com.cn/problem/P17118) · 省选/NOI−
- [P17866 [FJCPC 2026] Of course，宁宁](https://www.luogu.com.cn/problem/P17866) · 省选/NOI−
- [P10084 [GDKOI2024 提高组] 计算](https://www.luogu.com.cn/problem/P10084) · NOI/NOI+/CTSC

**快速幂**（20 题）

- [P3383 【模板】线性筛素数](https://www.luogu.com.cn/problem/P3383) · 普及−
- [B4185 [中山市赛 2024/科大国创杯小学组 2023] 倍数子串/子串](https://www.luogu.com.cn/problem/B4185) · 普及−
- [P2090 数字对](https://www.luogu.com.cn/problem/P2090) · 普及
- [P3951 [NOIP 2017 提高组] 小凯的疑惑](https://www.luogu.com.cn/problem/P3951) · 普及
- [B4290 [蓝桥杯青少年组省赛 2022] 组合](https://www.luogu.com.cn/problem/B4290) · 普及
- [P2174 小Z的神奇数列](https://www.luogu.com.cn/problem/P2174) · 普及+/提高−
- [P5431 【模板】模意义下的乘法逆元 2](https://www.luogu.com.cn/problem/P5431) · 普及+/提高−
- [P2260 [清华集训 2012] 模积和](https://www.luogu.com.cn/problem/P2260) · 提高
- [P3403 跳楼机](https://www.luogu.com.cn/problem/P3403) · 提高
- [P4296 [AHOI2007] 密码箱](https://www.luogu.com.cn/problem/P4296) · 提高
- [P4885 灭顶之灾](https://www.luogu.com.cn/problem/P4885) · 提高
- [P5656 【模板】二元一次不定方程 (exgcd)](https://www.luogu.com.cn/problem/P5656) · 提高
- [P3306 [SDOI2013] 随机数生成器](https://www.luogu.com.cn/problem/P3306) · 提高+/省选−
- [P6091 【模板】原根](https://www.luogu.com.cn/problem/P6091) · 提高+/省选−
- [P3768 简单的数学题](https://www.luogu.com.cn/problem/P3768) · 省选/NOI−
- [P4495 [HAOI2018] 奇怪的背包](https://www.luogu.com.cn/problem/P4495) · 省选/NOI−
- [P5491 【模板】二次剩余](https://www.luogu.com.cn/problem/P5491) · 省选/NOI−
- [P5919 [POI 2004] MAK](https://www.luogu.com.cn/problem/P5919) · 省选/NOI−
- [P7325 [WC2021] 斐波那契](https://www.luogu.com.cn/problem/P7325) · 省选/NOI−
- [P5668 【模板】N 次剩余](https://www.luogu.com.cn/problem/P5668) · NOI/NOI+/CTSC

**扩展欧几里得算法**（20 题）

- [P3811 【模板】模意义下的乘法逆元](https://www.luogu.com.cn/problem/P3811) · 普及
- [P9788 [ROIR 2020] 区域规划 (Day2)](https://www.luogu.com.cn/problem/P9788) · 普及
- [P1082 [NOIP 2012 提高组] 同余方程](https://www.luogu.com.cn/problem/P1082) · 普及+/提高−
- [P1292 倒酒](https://www.luogu.com.cn/problem/P1292) · 普及+/提高−
- [P12952 [GCJ Farewell Round #2] Intruder Outsmarting](https://www.luogu.com.cn/problem/P12952) · 普及+/提高−
- [P13403 [GCJ 2010 #3] De-RNG-ed](https://www.luogu.com.cn/problem/P13403) · 普及+/提高−
- [P1516 [ZJOI2002] 青蛙的约会](https://www.luogu.com.cn/problem/P1516) · 提高
- [P2054 [AHOI2005] 洗牌](https://www.luogu.com.cn/problem/P2054) · 提高
- [P2421 [NOI2002] 荒岛野人](https://www.luogu.com.cn/problem/P2421) · 提高
- [P3409 值日班长值周班长](https://www.luogu.com.cn/problem/P3409) · 提高
- [P3986 斐波那契数列](https://www.luogu.com.cn/problem/P3986) · 提高
- [P4031 [Code+#2] 可做题2](https://www.luogu.com.cn/problem/P4031) · 提高
- [P4777 【模板】扩展中国剩余定理（EXCRT）](https://www.luogu.com.cn/problem/P4777) · 提高
- [P17361 [ECNA 2024] Marching Orders](https://www.luogu.com.cn/problem/P17361) · 提高
- [P4444 [COCI 2017/2018 #3] Sažetak](https://www.luogu.com.cn/problem/P4444) · 省选/NOI−
- [P6299 差别](https://www.luogu.com.cn/problem/P6299) · 省选/NOI−
- [P10760 [BalticOI 2024] Portal](https://www.luogu.com.cn/problem/P10760) · 省选/NOI−
- [P6690 一次函数](https://www.luogu.com.cn/problem/P6690) · NOI/NOI+/CTSC
- [P8457 「SWTR-8」幂塔方程](https://www.luogu.com.cn/problem/P8457) · NOI/NOI+/CTSC
- [P16331 After All ～綴る想い～](https://www.luogu.com.cn/problem/P16331) · NOI/NOI+/CTSC

**同余**（20 题）

- [P4956 [COCI 2017/2018 #6] Davor](https://www.luogu.com.cn/problem/P4956) · 入门
- [B3754 [信息与未来 2019] 鸡兔同笼](https://www.luogu.com.cn/problem/B3754) · 普及−
- [P11144 「SFMOI Round I」Strange Madoka Game](https://www.luogu.com.cn/problem/P11144) · 普及
- [P3951 [NOIP 2017 提高组] 小凯的疑惑](https://www.luogu.com.cn/problem/P3951) · 普及
- [P4549 【模板】裴蜀定理](https://www.luogu.com.cn/problem/P4549) · 普及
- [P3811 【模板】模意义下的乘法逆元](https://www.luogu.com.cn/problem/P3811) · 普及
- [P9788 [ROIR 2020] 区域规划 (Day2)](https://www.luogu.com.cn/problem/P9788) · 普及
- [P2613 【模板】有理数取余](https://www.luogu.com.cn/problem/P2613) · 普及+/提高−
- [P1052 [NOIP 2005 提高组] 过河](https://www.luogu.com.cn/problem/P1052) · 普及+/提高−
- [P1082 [NOIP 2012 提高组] 同余方程](https://www.luogu.com.cn/problem/P1082) · 普及+/提高−
- [P1292 倒酒](https://www.luogu.com.cn/problem/P1292) · 普及+/提高−
- [P12952 [GCJ Farewell Round #2] Intruder Outsmarting](https://www.luogu.com.cn/problem/P12952) · 普及+/提高−
- [P14978 [USACO26JAN1] Mooclear Reactor S](https://www.luogu.com.cn/problem/P14978) · 提高
- [P3868 [TJOI2009] 猜数字](https://www.luogu.com.cn/problem/P3868) · 提高
- [P4774 [NOI2018] 屠龙勇士](https://www.luogu.com.cn/problem/P4774) · 提高+/省选−
- [P17070 [ICPC 2017 Shenyang R] Heron and His Triangle](https://www.luogu.com.cn/problem/P17070) · 提高+/省选−
- [P7779 『JROI-2 / Stoi2039』等你下课](https://www.luogu.com.cn/problem/P7779) · 省选/NOI−
- [P8380 Two Hypercubes](https://www.luogu.com.cn/problem/P8380) · 省选/NOI−
- [P10660 BZOJ2759 一个动态树好题](https://www.luogu.com.cn/problem/P10660) · 省选/NOI−
- [P14551 【模板】Pell 方程](https://www.luogu.com.cn/problem/P14551) · NOI/NOI+/CTSC

**中国剩余定理 CRT**（20 题）

- [P12155 [蓝桥杯 2025 省 Java B] 消失的蓝宝](https://www.luogu.com.cn/problem/P12155) · 普及−
- [B4221 [常州市赛 2023] 红绿灯](https://www.luogu.com.cn/problem/B4221) · 普及+/提高−
- [P1495 【模板】中国剩余定理（CRT）/ 曹冲养猪](https://www.luogu.com.cn/problem/P1495) · 提高
- [P4861 按钮](https://www.luogu.com.cn/problem/P4861) · 提高
- [P8060 [POI 2003] Sums](https://www.luogu.com.cn/problem/P8060) · 提高
- [P8961 「WHOI-4」ggcd](https://www.luogu.com.cn/problem/P8961) · 提高
- [P13107 [GCJ 2019 #1A] Golf Gophers](https://www.luogu.com.cn/problem/P13107) · 提高
- [P2183 [国家集训队] 礼物](https://www.luogu.com.cn/problem/P2183) · 省选/NOI−
- [P4245 【模板】任意模数多项式乘法](https://www.luogu.com.cn/problem/P4245) · 省选/NOI−
- [P4720 【模板】扩展卢卡斯定理 / exLucas](https://www.luogu.com.cn/problem/P4720) · 省选/NOI−
- [P5345 【XR-1】快乐肥宅](https://www.luogu.com.cn/problem/P5345) · 省选/NOI−
- [P10594 BZOJ2445 最大团](https://www.luogu.com.cn/problem/P10594) · 省选/NOI−
- [P11211 『STA - R8』随机数生成器](https://www.luogu.com.cn/problem/P11211) · 省选/NOI−
- [P12010 【MX-X10-T6】[LSOT-4] 集合](https://www.luogu.com.cn/problem/P12010) · 省选/NOI−
- [P12694 BZOJ2219 数论之神](https://www.luogu.com.cn/problem/P12694) · 省选/NOI−
- [P13046 [GCJ 2021 Finals] Divisible Divisions](https://www.luogu.com.cn/problem/P13046) · 省选/NOI−
- [P14656 苍蓝月](https://www.luogu.com.cn/problem/P14656) · 省选/NOI−
- [P15372 『ICerOI Round 1』平行的她](https://www.luogu.com.cn/problem/P15372) · 省选/NOI−
- [P3726 [AHOI2017/HNOI2017] 抛硬币](https://www.luogu.com.cn/problem/P3726) · NOI/NOI+/CTSC
- [P17606 「RiOI-8」橘 シェリー](https://www.luogu.com.cn/problem/P17606) · NOI/NOI+/CTSC

**莫比乌斯反演**（20 题）

- [P1447 [NOI2010] 能量采集](https://www.luogu.com.cn/problem/P1447) · 提高
- [P4450 双亲数](https://www.luogu.com.cn/problem/P4450) · 提高
- [P1829 [集训队互测 2010] Crash的数字表格 / JZPTAB](https://www.luogu.com.cn/problem/P1829) · 提高+/省选−
- [P3455 [POI 2007] ZAP-Queries](https://www.luogu.com.cn/problem/P3455) · 提高+/省选−
- [P3911 最小公倍数之和](https://www.luogu.com.cn/problem/P3911) · 提高+/省选−
- [P5221 Product](https://www.luogu.com.cn/problem/P5221) · 提高+/省选−
- [P3307 [SDOI2013] 项链](https://www.luogu.com.cn/problem/P3307) · 省选/NOI−
- [P3700 [CQOI2017] 小 Q 的表格](https://www.luogu.com.cn/problem/P3700) · 省选/NOI−
- [P4449 于神之怒加强版](https://www.luogu.com.cn/problem/P4449) · 省选/NOI−
- [P4917 天守阁的地板](https://www.luogu.com.cn/problem/P4917) · 省选/NOI−
- [P5218 无聊的水题 II](https://www.luogu.com.cn/problem/P5218) · 省选/NOI−
- [P6222 「P6156 简单题」加强版](https://www.luogu.com.cn/problem/P6222) · 省选/NOI−
- [P6825 「EZEC-4」求和](https://www.luogu.com.cn/problem/P6825) · 省选/NOI−
- [P7360 「JZOI-1」红包](https://www.luogu.com.cn/problem/P7360) · 省选/NOI−
- [P7504 「HMOI R1」可爱的德丽莎](https://www.luogu.com.cn/problem/P7504) · 省选/NOI−
- [P3784 [SDOI2017] 遗忘的集合](https://www.luogu.com.cn/problem/P3784) · NOI/NOI+/CTSC
- [P4619 [SDOI2018] 旧试题](https://www.luogu.com.cn/problem/P4619) · NOI/NOI+/CTSC
- [P5518 [MtOI2019] 幽灵乐团 / 莫比乌斯反演基础练习题](https://www.luogu.com.cn/problem/P5518) · NOI/NOI+/CTSC
- [P6384 『MdOI R2』Quo Vadis](https://www.luogu.com.cn/problem/P6384) · NOI/NOI+/CTSC
- [P7486 「Stoi2031」彩虹](https://www.luogu.com.cn/problem/P7486) · NOI/NOI+/CTSC

**积性函数**（20 题）

- [P16634 [GKS 2017 #G] Huge Numbers](https://www.luogu.com.cn/problem/P16634) · 普及
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P12272 [蓝桥杯 2024 国 Python B] 全 X 数](https://www.luogu.com.cn/problem/P12272) · 提高
- [P14582 [LNCPC 2025] 被抠的键盘](https://www.luogu.com.cn/problem/P14582) · 提高
- [P3704 [SDOI2017] 数字表格](https://www.luogu.com.cn/problem/P3704) · 提高+/省选−
- [P1891 疯狂 LCM](https://www.luogu.com.cn/problem/P1891) · 提高+/省选−
- [P3312 [SDOI2014] 数表](https://www.luogu.com.cn/problem/P3312) · 省选/NOI−
- [P4844 LJJ爱数数](https://www.luogu.com.cn/problem/P4844) · 省选/NOI−
- [P6271 [湖北省队互测2014] 一个人的数论](https://www.luogu.com.cn/problem/P6271) · 省选/NOI−
- [P6860 象棋与马](https://www.luogu.com.cn/problem/P6860) · 省选/NOI−
- [P4213 【模板】杜教筛](https://www.luogu.com.cn/problem/P4213) · 省选/NOI−
- [P9238 [蓝桥杯 2023 省 A] 翻转硬币](https://www.luogu.com.cn/problem/P9238) · 省选/NOI−
- [P10186 [YDOI R1] Lattice](https://www.luogu.com.cn/problem/P10186) · 省选/NOI−
- [P2025 Dirichlet 半在线卷积](https://www.luogu.com.cn/problem/P2025) · 省选/NOI−
- [P17813 [ICPC 2019 Nanchang R] Summon](https://www.luogu.com.cn/problem/P17813) · 省选/NOI−
- [P1587 [NOI2016] 循环之美](https://www.luogu.com.cn/problem/P1587) · NOI/NOI+/CTSC
- [P4916 [MtOI2018] 魔力环](https://www.luogu.com.cn/problem/P4916) · NOI/NOI+/CTSC
- [P7277 平凡点滴](https://www.luogu.com.cn/problem/P7277) · NOI/NOI+/CTSC
- [P17255 [Aboi 2077] 全部夢だった！](https://www.luogu.com.cn/problem/P17255) · NOI/NOI+/CTSC

**BSGS**（19 题）

- [P2485 [SDOI2011] 计算器](https://www.luogu.com.cn/problem/P2485) · 提高
- [P3846 【模板】BSGS / [TJOI2007] 可爱的质数](https://www.luogu.com.cn/problem/P3846) · 提高
- [P4028 New Product](https://www.luogu.com.cn/problem/P4028) · 提高
- [P4884 多少个 1？](https://www.luogu.com.cn/problem/P4884) · 提高
- [P4454 [CQOI2018] 破解D-H协议](https://www.luogu.com.cn/problem/P4454) · 提高
- [P4861 按钮](https://www.luogu.com.cn/problem/P4861) · 提高
- [P17254 线性筛 2](https://www.luogu.com.cn/problem/P17254) · 提高+/省选−
- [P3306 [SDOI2013] 随机数生成器](https://www.luogu.com.cn/problem/P3306) · 提高+/省选−
- [P4195 【模板】扩展 BSGS / exBSGS](https://www.luogu.com.cn/problem/P4195) · 省选/NOI−
- [P6736 「Wdsr-2」白泽教育](https://www.luogu.com.cn/problem/P6736) · 省选/NOI−
- [P11175 【模板】基于值域预处理的快速离散对数](https://www.luogu.com.cn/problem/P11175) · 省选/NOI−
- [P12239 [蓝桥杯 2023 国 Java A] 游戏的得分](https://www.luogu.com.cn/problem/P12239) · 省选/NOI−
- [P12523 [Aboi Round 1] Nomad](https://www.luogu.com.cn/problem/P12523) · 省选/NOI−
- [P12694 BZOJ2219 数论之神](https://www.luogu.com.cn/problem/P12694) · 省选/NOI−
- [P12011 【MX-X10-T7】[LSOT-4] 春开，意遥遥。](https://www.luogu.com.cn/problem/P12011) · NOI/NOI+/CTSC
- [P12541 [APIO2025] Hack!](https://www.luogu.com.cn/problem/P12541) · NOI/NOI+/CTSC
- [P17225 [Math×Girl²] 算术课堂](https://www.luogu.com.cn/problem/P17225) · NOI/NOI+/CTSC
- [P5668 【模板】N 次剩余](https://www.luogu.com.cn/problem/P5668) · NOI/NOI+/CTSC
- [P6690 一次函数](https://www.luogu.com.cn/problem/P6690) · NOI/NOI+/CTSC

#### 线性代数与方程

**高斯消元**（20 题）

- [P8121 「RdOI R3.5 附加」ACP-II](https://www.luogu.com.cn/problem/P8121) · 暂无评定
- [P7556 [USACO21OPEN] Do You Know Your ABCs? S](https://www.luogu.com.cn/problem/P7556) · 普及
- [P2447 [SDOI2010] 外星千足虫](https://www.luogu.com.cn/problem/P2447) · 提高
- [P3389 【模板】高斯消元法](https://www.luogu.com.cn/problem/P3389) · 提高
- [P3812 【模板】线性基](https://www.luogu.com.cn/problem/P3812) · 提高
- [P4783 【模板】矩阵求逆](https://www.luogu.com.cn/problem/P4783) · 提高
- [P6518 [CEOI 2010] arithmetic (day1)](https://www.luogu.com.cn/problem/P6518) · 提高
- [P2011 计算电压](https://www.luogu.com.cn/problem/P2011) · 省选/NOI−
- [P2973 [USACO10HOL] Driving Out the Piggies G](https://www.luogu.com.cn/problem/P2973) · 省选/NOI−
- [P3232 [HNOI2013 / JSOI2013] 游走](https://www.luogu.com.cn/problem/P3232) · 省选/NOI−
- [P3429 [POI 2005] DWA-Two Parties](https://www.luogu.com.cn/problem/P3429) · 省选/NOI−
- [P5415 [YNOI2019] 游戏](https://www.luogu.com.cn/problem/P5415) · 省选/NOI−
- [P6125 [JSOI2009] 有趣的游戏](https://www.luogu.com.cn/problem/P6125) · 省选/NOI−
- [P6178 【模板】Matrix-Tree 定理](https://www.luogu.com.cn/problem/P6178) · 省选/NOI−
- [P7429 [THUPC 2017] 气氛](https://www.luogu.com.cn/problem/P7429) · 省选/NOI−
- [P8580 [CoE R5] 罚球](https://www.luogu.com.cn/problem/P8580) · 省选/NOI−
- [P8967 追寻 | Pursuit of Dream](https://www.luogu.com.cn/problem/P8967) · 省选/NOI−
- [P3706 [SDOI2017] 硬币游戏](https://www.luogu.com.cn/problem/P3706) · NOI/NOI+/CTSC
- [P5296 [北京省选集训2019] 生成树计数](https://www.luogu.com.cn/problem/P5296) · NOI/NOI+/CTSC
- [P8559 寻宝（Treasure）](https://www.luogu.com.cn/problem/P8559) · NOI/NOI+/CTSC

**矩阵乘法**（20 题）

- [B2104 矩阵加法](https://www.luogu.com.cn/problem/B2104) · 入门
- [P1962 斐波那契数列](https://www.luogu.com.cn/problem/P1962) · 普及+/提高−
- [P3390 【模板】矩阵快速幂](https://www.luogu.com.cn/problem/P3390) · 普及+/提高−
- [P3758 [TJOI2017] 可乐](https://www.luogu.com.cn/problem/P3758) · 普及+/提高−
- [P3097 [USACO13DEC] Optimal Milking G](https://www.luogu.com.cn/problem/P3097) · 提高
- [P4159 [SCOI2009] 迷路](https://www.luogu.com.cn/problem/P4159) · 提高
- [P5789 [TJOI2017] 可乐（数据加强版）](https://www.luogu.com.cn/problem/P5789) · 提高
- [P5004 专心OI - 跳房子](https://www.luogu.com.cn/problem/P5004) · 提高
- [P2100 凌乱的地下室](https://www.luogu.com.cn/problem/P2100) · 提高
- [P2151 [SDOI2009] HH 去散步](https://www.luogu.com.cn/problem/P2151) · 提高+/省选−
- [P4340 [SHOI2016] 随机序列](https://www.luogu.com.cn/problem/P4340) · 提高+/省选−
- [P6190 [NOI Online #1 入门组] 魔法](https://www.luogu.com.cn/problem/P6190) · 提高+/省选−
- [P3328 [SDOI2015] 音质检测](https://www.luogu.com.cn/problem/P3328) · 省选/NOI−
- [P3981 琅泽难题](https://www.luogu.com.cn/problem/P3981) · 省选/NOI−
- [P5173 传球](https://www.luogu.com.cn/problem/P5173) · 省选/NOI−
- [B3983 [信息与未来 2024] AI 机器人](https://www.luogu.com.cn/problem/B3983) · 省选/NOI−
- [P5165 xtq的棋盘](https://www.luogu.com.cn/problem/P5165) · 省选/NOI−
- [P6734 「Wdsr-2」阴阳玉](https://www.luogu.com.cn/problem/P6734) · 省选/NOI−
- [P6115 【模板】整式递推](https://www.luogu.com.cn/problem/P6115) · NOI/NOI+/CTSC
- [P17229 [Math×Girl²] 英雄变奏曲](https://www.luogu.com.cn/problem/P17229) · NOI/NOI+/CTSC

**线性基**（20 题）

- [P10774 BZOJ3563 DZY Loves Chinese](https://www.luogu.com.cn/problem/P10774) · 暂无评定
- [P16225 [蓝桥杯 2026 省 A] 量子 2048](https://www.luogu.com.cn/problem/P16225) · 普及+/提高−
- [P11146 「SFMOI Round I」Strange Train Game](https://www.luogu.com.cn/problem/P11146) · 提高
- [P4301 [CQOI2013] 新Nim游戏](https://www.luogu.com.cn/problem/P4301) · 提高+/省选−
- [P4839 P 哥的桶](https://www.luogu.com.cn/problem/P4839) · 提高+/省选−
- [P3265 [JLOI2015] 装备购买](https://www.luogu.com.cn/problem/P3265) · 省选/NOI−
- [P4151 [WC2011] 最大 XOR 和路径](https://www.luogu.com.cn/problem/P4151) · 省选/NOI−
- [P5556 圣剑护符](https://www.luogu.com.cn/problem/P5556) · 省选/NOI−
- [P9382 [THUPC 2023 决赛] Freshman Dream](https://www.luogu.com.cn/problem/P9382) · 省选/NOI−
- [P10591 BZOJ4671 异或图](https://www.luogu.com.cn/problem/P10591) · 省选/NOI−
- [P11620 [Ynoi Easy Round 2025] TEST_34](https://www.luogu.com.cn/problem/P11620) · 省选/NOI−
- [P12259 [蓝桥杯 2024 国 Java B] 最优路径](https://www.luogu.com.cn/problem/P12259) · 省选/NOI−
- [P14386 [JOISC 2017] 故障机器](https://www.luogu.com.cn/problem/P14386) · 省选/NOI−
- [P15044 [UOI 2022 II Stage] 树](https://www.luogu.com.cn/problem/P15044) · 省选/NOI−
- [P16596 【四川省集】仙人掌最小值查询](https://www.luogu.com.cn/problem/P16596) · 省选/NOI−
- [P7451 [THUSC 2017] 杜老师](https://www.luogu.com.cn/problem/P7451) · NOI/NOI+/CTSC
- [P9041 [PA 2021] Fiolki 2](https://www.luogu.com.cn/problem/P9041) · NOI/NOI+/CTSC
- [P10075 [GDKOI2024 普及组] 切割](https://www.luogu.com.cn/problem/P10075) · NOI/NOI+/CTSC
- [P10778 BZOJ3569 DZY Loves Chinese II](https://www.luogu.com.cn/problem/P10778) · NOI/NOI+/CTSC
- [P16379 [NordicOI 2026] Backrooms 后台](https://www.luogu.com.cn/problem/P16379) · NOI/NOI+/CTSC

#### 组合计数

**组合计数**（20 题）

- [B4031 [语言月赛 202409] 始终](https://www.luogu.com.cn/problem/B4031) · 入门
- [P1680 奇怪的分组](https://www.luogu.com.cn/problem/P1680) · 普及
- [P5135 painting](https://www.luogu.com.cn/problem/P5135) · 普及
- [P10413 [蓝桥杯 2023 国 A] 圆上的连线](https://www.luogu.com.cn/problem/P10413) · 普及
- [P5148 大循环](https://www.luogu.com.cn/problem/P5148) · 普及+/提高−
- [P1762 偶数](https://www.luogu.com.cn/problem/P1762) · 普及+/提高−
- [P3807 【模板】卢卡斯定理 / Lucas 定理](https://www.luogu.com.cn/problem/P3807) · 提高
- [P5377 [THUPC 2019] 鸽鸽的分割](https://www.luogu.com.cn/problem/P5377) · 提高
- [P13473 [GCJ 2008 #3] Endless Knight](https://www.luogu.com.cn/problem/P13473) · 提高
- [P4448 [AHOI2018初中组] 球球的排列](https://www.luogu.com.cn/problem/P4448) · 提高+/省选−
- [P14654 夤生月](https://www.luogu.com.cn/problem/P14654) · 提高+/省选−
- [P3330 [ZJOI2011] 看电影](https://www.luogu.com.cn/problem/P3330) · 省选/NOI−
- [P4778 Counting swaps](https://www.luogu.com.cn/problem/P4778) · 省选/NOI−
- [P5598 【XR-4】混乱度](https://www.luogu.com.cn/problem/P5598) · 省选/NOI−
- [P7327 「MCOI-07」Dream and Discs](https://www.luogu.com.cn/problem/P7327) · 省选/NOI−
- [P17487 狱符「狱炎灯笼迷宫」](https://www.luogu.com.cn/problem/P17487) · 省选/NOI−
- [P5042 [集训队互测 2015] 丢失的题面（ydc的题面）](https://www.luogu.com.cn/problem/P5042) · NOI/NOI+/CTSC
- [P5853 [USACO19DEC] Tree Depth P](https://www.luogu.com.cn/problem/P5853) · NOI/NOI+/CTSC
- [P11613 [PA 2016] 覆盖 / Pokrycia](https://www.luogu.com.cn/problem/P11613) · NOI/NOI+/CTSC
- [P17885 「IXOI R4」欸，云朵！？ （加强版）](https://www.luogu.com.cn/problem/P17885) · NOI/NOI+/CTSC

**容斥原理**（20 题）

- [P1287 盒子与球](https://www.luogu.com.cn/problem/P1287) · 普及−
- [P3197 [HNOI2008] 越狱](https://www.luogu.com.cn/problem/P3197) · 普及
- [P1385 密令](https://www.luogu.com.cn/problem/P1385) · 普及+/提高−
- [P2516 [HAOI2010] 最长公共子序列](https://www.luogu.com.cn/problem/P2516) · 普及+/提高−
- [P3801 红色的幻想乡](https://www.luogu.com.cn/problem/P3801) · 普及+/提高−
- [P2167 [SDOI2009] Bill的挑战](https://www.luogu.com.cn/problem/P2167) · 提高
- [P2332 [SCOI2006] 数字立方体](https://www.luogu.com.cn/problem/P2332) · 提高
- [P3813 [FJOI2017] 矩阵填数](https://www.luogu.com.cn/problem/P3813) · 提高
- [P1819 公共子序列](https://www.luogu.com.cn/problem/P1819) · 提高+/省选−
- [P3565 [POI 2014] HOT-Hotels](https://www.luogu.com.cn/problem/P3565) · 提高+/省选−
- [P3598 Koishi Loves Number Theory](https://www.luogu.com.cn/problem/P3598) · 提高+/省选−
- [P3160 [CQOI2012] 局部极小值](https://www.luogu.com.cn/problem/P3160) · 省选/NOI−
- [P3175 [HAOI2015] 按位或](https://www.luogu.com.cn/problem/P3175) · 省选/NOI−
- [P3270 [JLOI2016] 成绩比较](https://www.luogu.com.cn/problem/P3270) · 省选/NOI−
- [P3271 [JLOI2016] 方](https://www.luogu.com.cn/problem/P3271) · 省选/NOI−
- [P3301 [SDOI2013] 方程](https://www.luogu.com.cn/problem/P3301) · 省选/NOI−
- [P3349 [ZJOI2016] 小星星](https://www.luogu.com.cn/problem/P3349) · 省选/NOI−
- [P4099 [HEOI2013] SAO](https://www.luogu.com.cn/problem/P4099) · 省选/NOI−
- [P4336 [SHOI2016] 黑暗前的幻想乡](https://www.luogu.com.cn/problem/P4336) · 省选/NOI−
- [P4233 射命丸文的笔记](https://www.luogu.com.cn/problem/P4233) · NOI/NOI+/CTSC

**生成函数**（20 题）

- [P5020 [NOIP 2018 提高组] 货币系统](https://www.luogu.com.cn/problem/P5020) · 普及+/提高−
- [P4717 【模板】快速莫比乌斯 / 沃尔什变换 (FMT / FWT)](https://www.luogu.com.cn/problem/P4717) · 提高+/省选−
- [P4451 [国家集训队] 整数的lqp拆分](https://www.luogu.com.cn/problem/P4451) · 省选/NOI−
- [P4831 Scarlet loves WenHuaKe](https://www.luogu.com.cn/problem/P4831) · 省选/NOI−
- [P5349 幂](https://www.luogu.com.cn/problem/P5349) · 省选/NOI−
- [P5748 集合划分计数](https://www.luogu.com.cn/problem/P5748) · 省选/NOI−
- [P3723 [AHOI2017/HNOI2017] 礼物](https://www.luogu.com.cn/problem/P3723) · 省选/NOI−
- [P4512 【模板】多项式除法](https://www.luogu.com.cn/problem/P4512) · 省选/NOI−
- [P5245 【模板】多项式快速幂](https://www.luogu.com.cn/problem/P5245) · 省选/NOI−
- [P5408 第一类斯特林数·行](https://www.luogu.com.cn/problem/P5408) · 省选/NOI−
- [P6800 【模板】Chirp Z-Transform](https://www.luogu.com.cn/problem/P6800) · 省选/NOI−
- [P3993 [BJOI2017] 同构](https://www.luogu.com.cn/problem/P3993) · NOI/NOI+/CTSC
- [P5289 [十二省联考 2019] 皮配](https://www.luogu.com.cn/problem/P5289) · NOI/NOI+/CTSC
- [P5827 点双连通图计数](https://www.luogu.com.cn/problem/P5827) · NOI/NOI+/CTSC
- [P6073 『MdOI R1』Epic Convolution](https://www.luogu.com.cn/problem/P6073) · NOI/NOI+/CTSC
- [P1916 Hermite 多点求值 / 多点 Taylor 展开](https://www.luogu.com.cn/problem/P1916) · NOI/NOI+/CTSC
- [P5373 【模板】多项式复合函数](https://www.luogu.com.cn/problem/P5373) · NOI/NOI+/CTSC
- [P8556 心跳 加强版](https://www.luogu.com.cn/problem/P8556) · NOI/NOI+/CTSC
- [P9248 [集训队互测 2018] 完美的集合](https://www.luogu.com.cn/problem/P9248) · NOI/NOI+/CTSC
- [P10249 【模板】多项式复合函数（加强版）](https://www.luogu.com.cn/problem/P10249) · NOI/NOI+/CTSC

**Burnside 引理与 Polya 定理**（20 题）

- [P7299 [USACO21JAN] Dance Mooves S](https://www.luogu.com.cn/problem/P7299) · 普及+/提高−
- [P2091 排序](https://www.luogu.com.cn/problem/P2091) · 提高
- [P3207 [HNOI2010] 物品调度](https://www.luogu.com.cn/problem/P3207) · 提高
- [P8878 『STA - R1』好吃的智慧果子](https://www.luogu.com.cn/problem/P8878) · 提高
- [P16900 [GKS 2022 #H] Level Design](https://www.luogu.com.cn/problem/P16900) · 提高
- [P2561 [AHOI2002] 黑白瓷砖](https://www.luogu.com.cn/problem/P2561) · 省选/NOI−
- [P8633 [蓝桥杯 2015 国 B] 模型染色](https://www.luogu.com.cn/problem/P8633) · 省选/NOI−
- [P17206 「DLESS-6」Lost Requiem](https://www.luogu.com.cn/problem/P17206) · 省选/NOI−
- [P2565 [SCOI2009] 骰子的学问](https://www.luogu.com.cn/problem/P2565) · 省选/NOI−
- [P11028 [COTS 2020] 龙猫 Totoro](https://www.luogu.com.cn/problem/P11028) · 省选/NOI−
- [P13795 [SWERC 2023] Flag performance](https://www.luogu.com.cn/problem/P13795) · 省选/NOI−
- [P14310 【MX-S8-T3】图排列](https://www.luogu.com.cn/problem/P14310) · 省选/NOI−
- [P4128 [SHOI2006] 有色图](https://www.luogu.com.cn/problem/P4128) · NOI/NOI+/CTSC
- [P5900 无标号无根树计数](https://www.luogu.com.cn/problem/P5900) · NOI/NOI+/CTSC
- [P6598 烷烃计数](https://www.luogu.com.cn/problem/P6598) · NOI/NOI+/CTSC
- [P7438 更简单的排列计数](https://www.luogu.com.cn/problem/P7438) · NOI/NOI+/CTSC
- [P7440 「KrOI2021」Feux Follets](https://www.luogu.com.cn/problem/P7440) · NOI/NOI+/CTSC
- [P12695 序列游戏](https://www.luogu.com.cn/problem/P12695) · NOI/NOI+/CTSC
- [P13689 【MX-X16-T7】「DLESS-3」XOR and Generalized Linear Independence](https://www.luogu.com.cn/problem/P13689) · NOI/NOI+/CTSC
- [P17824 [COCI 2026/2027 #1] 有轨电车 / Tramvaj](https://www.luogu.com.cn/problem/P17824) · NOI/NOI+/CTSC

**斯特林数**（20 题）

- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P1350 车的放置](https://www.luogu.com.cn/problem/P1350) · 普及
- [P2476 [SCOI2008] 着色方案](https://www.luogu.com.cn/problem/P2476) · 普及
- [B4460 [合肥市小学组 2025 T4] 器材分组](https://www.luogu.com.cn/problem/B4460) · 普及
- [P1945 无边的网格](https://www.luogu.com.cn/problem/P1945) · 普及+/提高−
- [P4071 [SDOI2016] 排列计数](https://www.luogu.com.cn/problem/P4071) · 普及+/提高−
- [P5689 [CSP-S 2019 江西] 多叉堆](https://www.luogu.com.cn/problem/P5689) · 普及+/提高−
- [P2182 翻硬币](https://www.luogu.com.cn/problem/P2182) · 提高
- [P3862 数圈](https://www.luogu.com.cn/problem/P3862) · 提高
- [P4562 [JXOI2018] 游戏](https://www.luogu.com.cn/problem/P4562) · 提高
- [P5505 [JSOI2011] 分特产](https://www.luogu.com.cn/problem/P5505) · 提高
- [P4931 [MtOI2018] 情侣？给我烧了！（加强版）](https://www.luogu.com.cn/problem/P4931) · 提高+/省选−
- [P2612 [ZJOI2012] 波浪](https://www.luogu.com.cn/problem/P2612) · 省选/NOI−
- [P3734 [HAOI2017] 方案数](https://www.luogu.com.cn/problem/P3734) · 省选/NOI−
- [P4152 [WC2014] 时空穿梭](https://www.luogu.com.cn/problem/P4152) · 省选/NOI−
- [P5014 水の三角(修改版)](https://www.luogu.com.cn/problem/P5014) · 省选/NOI−
- [P5481 [BJOI2015] 糖果](https://www.luogu.com.cn/problem/P5481) · 省选/NOI−
- [P3336 [ZJOI2013] 话旧](https://www.luogu.com.cn/problem/P3336) · NOI/NOI+/CTSC
- [P5388 [Cnoi2019] 最终幻想](https://www.luogu.com.cn/problem/P5388) · NOI/NOI+/CTSC
- [P5828 边双连通图计数](https://www.luogu.com.cn/problem/P5828) · NOI/NOI+/CTSC

#### 概率与博弈

**概率与数学期望**（20 题）

- [P3189 [HNOI2007] 海盗分宝](https://www.luogu.com.cn/problem/P3189) · 暂无评定
- [P2911 [USACO08OCT] Bovine Bones G](https://www.luogu.com.cn/problem/P2911) · 入门
- [P1297 [国家集训队] 单选错位](https://www.luogu.com.cn/problem/P1297) · 普及+/提高−
- [P7875 「SWTR-7」IOI 2077](https://www.luogu.com.cn/problem/P7875) · 普及+/提高−
- [B4337 [中山市赛 2023] 简单数学题](https://www.luogu.com.cn/problem/B4337) · 普及+/提高−
- [P5249 [LnOI2019] 加特林轮盘赌](https://www.luogu.com.cn/problem/P5249) · 提高
- [P7495 异位坍缩](https://www.luogu.com.cn/problem/P7495) · 提高
- [P1850 [NOIP 2016 提高组] 换教室](https://www.luogu.com.cn/problem/P1850) · 提高
- [P4550 收集邮票](https://www.luogu.com.cn/problem/P4550) · 提高
- [P3412 仓鼠找sugar II](https://www.luogu.com.cn/problem/P3412) · 省选/NOI−
- [P5299 [PKUWC2018] Slay the Spire](https://www.luogu.com.cn/problem/P5299) · 省选/NOI−
- [P10831 [COTS 2023] 三角形 Trokuti](https://www.luogu.com.cn/problem/P10831) · 省选/NOI−
- [P2081 [NOI2012] 迷失游乐园](https://www.luogu.com.cn/problem/P2081) · 省选/NOI−
- [P3750 [六省联考 2017] 分手是祝愿](https://www.luogu.com.cn/problem/P3750) · 省选/NOI−
- [P4223 期望逆序对](https://www.luogu.com.cn/problem/P4223) · 省选/NOI−
- [P4637 [SHOI2011] 扫雷机器人](https://www.luogu.com.cn/problem/P4637) · 省选/NOI−
- [P4982 规划](https://www.luogu.com.cn/problem/P4982) · 省选/NOI−
- [P7247 教材运送](https://www.luogu.com.cn/problem/P7247) · NOI/NOI+/CTSC
- [P10325 超越（Transcendent）](https://www.luogu.com.cn/problem/P10325) · NOI/NOI+/CTSC
- [P4232 无意识之外的捉迷藏](https://www.luogu.com.cn/problem/P4232) · NOI/NOI+/CTSC

**简单博弈论**（20 题）

- [P1288 取数游戏 II](https://www.luogu.com.cn/problem/P1288) · 普及−
- [P1839 Play with Power](https://www.luogu.com.cn/problem/P1839) · 普及
- [B4379 [蓝桥杯青少年组省赛 2025] 硬币游戏](https://www.luogu.com.cn/problem/B4379) · 普及
- [P12658 [KOI 2023 Round 1] 格子游戏](https://www.luogu.com.cn/problem/P12658) · 普及
- [P1430 序列取数](https://www.luogu.com.cn/problem/P1430) · 普及+/提高−
- [P2092 数字游戏](https://www.luogu.com.cn/problem/P2092) · 普及+/提高−
- [P3185 [HNOI2007] 分裂游戏](https://www.luogu.com.cn/problem/P3185) · 普及+/提高−
- [B4534 [信息与未来 2026] 桌面游戏](https://www.luogu.com.cn/problem/B4534) · 普及+/提高−
- [P2964 [USACO09NOV] A Coin Game S](https://www.luogu.com.cn/problem/P2964) · 提高
- [P3633 [APIO2011] 猜单词](https://www.luogu.com.cn/problem/P3633) · 提高
- [P4279 [SHOI2008] 小约翰的游戏](https://www.luogu.com.cn/problem/P4279) · 提高
- [P9387 [THUPC 2023 决赛] 巧克力](https://www.luogu.com.cn/problem/P9387) · 提高
- [P2575 高手过招](https://www.luogu.com.cn/problem/P2575) · 提高+/省选−
- [P2252 【模板】威佐夫博弈 / [SHOI2002] 取石子游戏](https://www.luogu.com.cn/problem/P2252) · 省选/NOI−
- [P5387 [Cnoi2019] 人形演舞](https://www.luogu.com.cn/problem/P5387) · 省选/NOI−
- [P7491 「Stoi2031」蒲公英的约定（vol.2）](https://www.luogu.com.cn/problem/P7491) · 省选/NOI−
- [P16790 [蓝桥杯 2026 国 A] 魔法前缀](https://www.luogu.com.cn/problem/P16790) · 省选/NOI−
- [P3179 [HAOI2015] 数组游戏](https://www.luogu.com.cn/problem/P3179) · NOI/NOI+/CTSC
- [P13000 [GCJ 2022 #3] Win As Second](https://www.luogu.com.cn/problem/P13000) · NOI/NOI+/CTSC
- [P17695 椎名真白](https://www.luogu.com.cn/problem/P17695) · NOI/NOI+/CTSC

#### 快速变换

**FFT**（20 题）

- [P4157 [SCOI2006] 整数划分](https://www.luogu.com.cn/problem/P4157) · 提高
- [P3338 [ZJOI2014] 力](https://www.luogu.com.cn/problem/P3338) · 省选/NOI−
- [P4238 【模板】多项式乘法逆](https://www.luogu.com.cn/problem/P4238) · 省选/NOI−
- [P4725 【模板】多项式对数函数（多项式 ln）](https://www.luogu.com.cn/problem/P4725) · 省选/NOI−
- [P5277 【模板】多项式开根（加强版）](https://www.luogu.com.cn/problem/P5277) · 省选/NOI−
- [P5667 拉格朗日插值2](https://www.luogu.com.cn/problem/P5667) · 省选/NOI−
- [P5265 多项式反三角函数](https://www.luogu.com.cn/problem/P5265) · 省选/NOI−
- [P5409 第一类斯特林数·列](https://www.luogu.com.cn/problem/P5409) · 省选/NOI−
- [P7122 Chino 与线段树](https://www.luogu.com.cn/problem/P7122) · 省选/NOI−
- [P8958 「CGOI-3」残暴圣所](https://www.luogu.com.cn/problem/P8958) · 省选/NOI−
- [P3789 Azuki loves coloring](https://www.luogu.com.cn/problem/P3789) · NOI/NOI+/CTSC
- [P5075 [JSOI2012] 分零食](https://www.luogu.com.cn/problem/P5075) · NOI/NOI+/CTSC
- [P5383 普通多项式转下降幂多项式](https://www.luogu.com.cn/problem/P5383) · NOI/NOI+/CTSC
- [P5644 [PKUWC2018] 猎人杀](https://www.luogu.com.cn/problem/P5644) · NOI/NOI+/CTSC
- [P5808 【模板】常系数非齐次线性递推](https://www.luogu.com.cn/problem/P5808) · NOI/NOI+/CTSC
- [P6295 有标号 DAG 计数](https://www.luogu.com.cn/problem/P6295) · NOI/NOI+/CTSC
- [P7265 Look At The Sky](https://www.luogu.com.cn/problem/P7265) · NOI/NOI+/CTSC
- [P7439 「KrOI2021」Feux Follets 弱化版](https://www.luogu.com.cn/problem/P7439) · NOI/NOI+/CTSC
- [P8768 [蓝桥杯 2021 国 A] 积木](https://www.luogu.com.cn/problem/P8768) · NOI/NOI+/CTSC
- [P10632 Normal](https://www.luogu.com.cn/problem/P10632) · NOI/NOI+/CTSC

### 5 动态规划（400 题）

#### 核心方法

**状态表示与状态计算**（20 题）

- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [B2175 最长公共子序列](https://www.luogu.com.cn/problem/B2175) · 普及−
- [P5095 [USACO12OPEN] Bookshelf S](https://www.luogu.com.cn/problem/P5095) · 普及−
- [P1103 书本整理](https://www.luogu.com.cn/problem/P1103) · 普及
- [P1122 最大子树和](https://www.luogu.com.cn/problem/P1122) · 普及
- [P3902 递增](https://www.luogu.com.cn/problem/P3902) · 普及
- [P9928 [NFLSPC #6] 来点不那么魔怔的题面](https://www.luogu.com.cn/problem/P9928) · 普及
- [P14746 下午茶时光](https://www.luogu.com.cn/problem/P14746) · 普及
- [P1040 [NOIP 2003 提高组] 加分二叉树](https://www.luogu.com.cn/problem/P1040) · 普及+/提高−
- [P1131 [ZJOI2007] 时态同步](https://www.luogu.com.cn/problem/P1131) · 普及+/提高−
- [P1799 数列](https://www.luogu.com.cn/problem/P1799) · 普及+/提高−
- [P10957 环路运输](https://www.luogu.com.cn/problem/P10957) · 普及+/提高−
- [P13871 [蓝桥杯 2024 省 Java/Python A] 吊坠](https://www.luogu.com.cn/problem/P13871) · 普及+/提高−
- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高
- [P2115 [USACO14MAR] Sabotage G](https://www.luogu.com.cn/problem/P2115) · 提高
- [P10972 I-Country](https://www.luogu.com.cn/problem/P10972) · 提高
- [P11498 [ROIR 2019] 机器学习 (Day 1)](https://www.luogu.com.cn/problem/P11498) · 提高
- [P4765 [CERC2014] The Imp](https://www.luogu.com.cn/problem/P4765) · 省选/NOI−
- [P16313 [ICPC 2023 Jinan R] 向未来说你好](https://www.luogu.com.cn/problem/P16313) · NOI/NOI+/CTSC

**边界、初始化与答案表示**（20 题）

- [P1048 [NOIP 2005 普及组] 采药](https://www.luogu.com.cn/problem/P1048) · 普及−
- [P1060 [NOIP 2006 普及组] 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1130 红牌](https://www.luogu.com.cn/problem/P1130) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1107 [BJWC2008] 雷涛的小猫](https://www.luogu.com.cn/problem/P1107) · 普及
- [P1108 [USACO99FALL] 低价购买](https://www.luogu.com.cn/problem/P1108) · 普及
- [P1137 旅行计划](https://www.luogu.com.cn/problem/P1137) · 普及
- [P1209 [USACO1.3] 修理牛棚 Barn Repair](https://www.luogu.com.cn/problem/P1209) · 普及
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1021 [NOIP 1999 提高组] 邮票面值设计（疑似错题）](https://www.luogu.com.cn/problem/P1021) · 普及+/提高−
- [P1026 [NOIP 2001 提高组] 统计单词个数](https://www.luogu.com.cn/problem/P1026) · 普及+/提高−
- [P1064 [NOIP 2006 提高组] 金明的预算方案](https://www.luogu.com.cn/problem/P1064) · 普及+/提高−
- [P1121 环状最大两段子段和](https://www.luogu.com.cn/problem/P1121) · 普及+/提高−
- [P1156 [USACO01OPEN] 垃圾陷阱](https://www.luogu.com.cn/problem/P1156) · 普及+/提高−
- [P1169 [ZJOI2007] 棋盘制作](https://www.luogu.com.cn/problem/P1169) · 普及+/提高−
- [P1136 迎接仪式](https://www.luogu.com.cn/problem/P1136) · 提高
- [P1174 打砖块](https://www.luogu.com.cn/problem/P1174) · 提高

**DP 优化：滚动数组**（20 题）

- [P1077 [NOIP 2012 普及组] 摆花](https://www.luogu.com.cn/problem/P1077) · 普及−
- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P1048 [NOIP 2005 普及组] 采药](https://www.luogu.com.cn/problem/P1048) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1060 [NOIP 2006 普及组] 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1130 红牌](https://www.luogu.com.cn/problem/P1130) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1203 [IOI 1993 / USACO1.1] 坏掉的项链 Broken Necklace](https://www.luogu.com.cn/problem/P1203) · 普及−
- [P1216 [IOI 1994 / USACO1.5] 数字三角形 Number Triangles](https://www.luogu.com.cn/problem/P1216) · 普及−
- [P1057 [NOIP 2008 普及组] 传球游戏](https://www.luogu.com.cn/problem/P1057) · 普及
- [P1140 [ICPC 2001 Taejon R] 相似基因](https://www.luogu.com.cn/problem/P1140) · 普及
- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1063 [NOIP 2006 提高组] 能量项链](https://www.luogu.com.cn/problem/P1063) · 普及+/提高−
- [P1171 售货员的难题](https://www.luogu.com.cn/problem/P1171) · 普及+/提高−

**DP 优化：单调队列与斜率优化**（20 题）

- [P1440 求m区间内的最小值](https://www.luogu.com.cn/problem/P1440) · 普及
- [P3512 [POI 2010] PIL-Pilots](https://www.luogu.com.cn/problem/P3512) · 普及
- [P2627 [USACO11OPEN] Mowing the Lawn G](https://www.luogu.com.cn/problem/P2627) · 普及+/提高−
- [P2569 [SCOI2010] 股票交易](https://www.luogu.com.cn/problem/P2569) · 提高
- [P3422 [POI 2005] LOT-A Journey to Mars](https://www.luogu.com.cn/problem/P3422) · 提高
- [P5017 [NOIP 2018 普及组] 摆渡车](https://www.luogu.com.cn/problem/P5017) · 提高
- [P2900 [USACO08MAR] Land Acquisition G](https://www.luogu.com.cn/problem/P2900) · 提高+/省选−
- [P4655 [CEOI 2017] Building Bridges](https://www.luogu.com.cn/problem/P4655) · 提高+/省选−
- [P11142 [APC001] Ex - Separation](https://www.luogu.com.cn/problem/P11142) · 提高+/省选−
- [P3994 高速公路](https://www.luogu.com.cn/problem/P3994) · 省选/NOI−
- [P5308 [COCI 2018/2019 #4] Akvizna](https://www.luogu.com.cn/problem/P5308) · 省选/NOI−
- [P6302 [NOI2019] 回家路线 加强版](https://www.luogu.com.cn/problem/P6302) · 省选/NOI−
- [P9476 [_-0 B] 地铁](https://www.luogu.com.cn/problem/P9476) · 省选/NOI−
- [P10966 K-Anonymous Sequence](https://www.luogu.com.cn/problem/P10966) · 省选/NOI−
- [P6684 [BalticOI 2020] 小丑 (Day1)](https://www.luogu.com.cn/problem/P6684) · 省选/NOI−
- [P11847 [USACO25FEB] True or False Test P](https://www.luogu.com.cn/problem/P11847) · 省选/NOI−
- [P1721 [NOI2016] 国王饮水记](https://www.luogu.com.cn/problem/P1721) · NOI/NOI+/CTSC
- [P9338 [JOIST 2023] 合唱 / Chorus](https://www.luogu.com.cn/problem/P9338) · NOI/NOI+/CTSC
- [P14198 [ICPC 2024 Hangzhou R] Let's Go! New Adventure](https://www.luogu.com.cn/problem/P14198) · NOI/NOI+/CTSC
- [P17892 [ICPC 2026 Nanchang I] Critical Perfect](https://www.luogu.com.cn/problem/P17892) · NOI/NOI+/CTSC

#### 基础模型

**数字三角形模型**（20 题）

- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P1048 [NOIP 2005 普及组] 采药](https://www.luogu.com.cn/problem/P1048) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1060 [NOIP 2006 普及组] 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及−
- [P1077 [NOIP 2012 普及组] 摆花](https://www.luogu.com.cn/problem/P1077) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1130 红牌](https://www.luogu.com.cn/problem/P1130) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1203 [IOI 1993 / USACO1.1] 坏掉的项链 Broken Necklace](https://www.luogu.com.cn/problem/P1203) · 普及−
- [P1216 [IOI 1994 / USACO1.5] 数字三角形 Number Triangles](https://www.luogu.com.cn/problem/P1216) · 普及−
- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P1057 [NOIP 2008 普及组] 传球游戏](https://www.luogu.com.cn/problem/P1057) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1103 书本整理](https://www.luogu.com.cn/problem/P1103) · 普及
- [P1107 [BJWC2008] 雷涛的小猫](https://www.luogu.com.cn/problem/P1107) · 普及
- [P1108 [USACO99FALL] 低价购买](https://www.luogu.com.cn/problem/P1108) · 普及

**最长上升子序列模型**（20 题）

- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P1048 [NOIP 2005 普及组] 采药](https://www.luogu.com.cn/problem/P1048) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1060 [NOIP 2006 普及组] 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及−
- [P1077 [NOIP 2012 普及组] 摆花](https://www.luogu.com.cn/problem/P1077) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1130 红牌](https://www.luogu.com.cn/problem/P1130) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1203 [IOI 1993 / USACO1.1] 坏掉的项链 Broken Necklace](https://www.luogu.com.cn/problem/P1203) · 普及−
- [P1216 [IOI 1994 / USACO1.5] 数字三角形 Number Triangles](https://www.luogu.com.cn/problem/P1216) · 普及−
- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P1057 [NOIP 2008 普及组] 传球游戏](https://www.luogu.com.cn/problem/P1057) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1103 书本整理](https://www.luogu.com.cn/problem/P1103) · 普及
- [P1107 [BJWC2008] 雷涛的小猫](https://www.luogu.com.cn/problem/P1107) · 普及
- [P1108 [USACO99FALL] 低价购买](https://www.luogu.com.cn/problem/P1108) · 普及

**背包问题**（20 题）

- [P1358 扑克牌](https://www.luogu.com.cn/problem/P1358) · 普及−
- [P1507 NASA的食物计划](https://www.luogu.com.cn/problem/P1507) · 普及−
- [P1510 精卫填海](https://www.luogu.com.cn/problem/P1510) · 普及−
- [P1679 神奇的四次方数](https://www.luogu.com.cn/problem/P1679) · 普及−
- [P1734 最大约数和](https://www.luogu.com.cn/problem/P1734) · 普及−
- [P1794 装备运输](https://www.luogu.com.cn/problem/P1794) · 普及−
- [P1802 5 倍经验日](https://www.luogu.com.cn/problem/P1802) · 普及−
- [P1877 [HAOI2012] 音量调节](https://www.luogu.com.cn/problem/P1877) · 普及−
- [P1926 小书童——刷题大军](https://www.luogu.com.cn/problem/P1926) · 普及−
- [P1474 [USACO2.3] Money System / [USACO07OCT] Cow Cash G](https://www.luogu.com.cn/problem/P1474) · 普及
- [P1489 猫狗大战](https://www.luogu.com.cn/problem/P1489) · 普及
- [P1509 找啊找啊找朋友](https://www.luogu.com.cn/problem/P1509) · 普及
- [P1833 樱花](https://www.luogu.com.cn/problem/P1833) · 普及
- [P1273 [CHCI 2002 Final Exam #2] 有线电视网](https://www.luogu.com.cn/problem/P1273) · 普及+/提高−
- [P1282 [CEOI 1997] 多米诺骨牌](https://www.luogu.com.cn/problem/P1282) · 普及+/提高−
- [P1537 [MCERC 1999] 弹珠](https://www.luogu.com.cn/problem/P1537) · 普及+/提高−
- [P1776 宝物筛选](https://www.luogu.com.cn/problem/P1776) · 普及+/提高−
- [P1272 [USACO02FEB] 重建道路](https://www.luogu.com.cn/problem/P1272) · 提高
- [P1858 多人背包](https://www.luogu.com.cn/problem/P1858) · 提高
- [P1335 [NOI2013] 小 Q 的修炼](https://www.luogu.com.cn/problem/P1335) · NOI/NOI+/CTSC

**线性 DP**（20 题）

- [P3009 [USACO11JAN] Profits S](https://www.luogu.com.cn/problem/P3009) · 普及−
- [B4296 [蓝桥杯青少年组国赛 2022] 最少问题](https://www.luogu.com.cn/problem/B4296) · 普及−
- [B4163 [BCSP-X 2024 12 月初中组] 序列选择](https://www.luogu.com.cn/problem/B4163) · 普及
- [B4426 [CSP-X2025 山东] IOI 串](https://www.luogu.com.cn/problem/B4426) · 普及
- [P12833 [蓝桥杯 2025 国 B] 斐波那契字符串](https://www.luogu.com.cn/problem/P12833) · 普及
- [P13792 [SWERC 2023] Card game](https://www.luogu.com.cn/problem/P13792) · 普及
- [P2365 [IOI 2002] 任务安排](https://www.luogu.com.cn/problem/P2365) · 普及+/提高−
- [P5124 [USACO18DEC] Teamwork G](https://www.luogu.com.cn/problem/P5124) · 普及+/提高−
- [P10964 Fence Obstacle Course](https://www.luogu.com.cn/problem/P10964) · 普及+/提高−
- [P12302 [ICPC 2023 WF] 时差](https://www.luogu.com.cn/problem/P12302) · 普及+/提高−
- [P14078 [GESP202509 七级] 金币收集](https://www.luogu.com.cn/problem/P14078) · 普及+/提高−
- [P14924 [GESP202512 八级] 宝石项链](https://www.luogu.com.cn/problem/P14924) · 普及+/提高−
- [P4303 [AHOI2006] 基因匹配](https://www.luogu.com.cn/problem/P4303) · 提高
- [P7240 [JSOI2014] 打兔子](https://www.luogu.com.cn/problem/P7240) · 提高
- [P10976 统计重复个数](https://www.luogu.com.cn/problem/P10976) · 提高
- [P10977 Cut the Sequence](https://www.luogu.com.cn/problem/P10977) · 提高
- [P12917 [POI 2021/2022 R3] 小矮人派对 2 / Impreza krasnali 2](https://www.luogu.com.cn/problem/P12917) · 提高
- [P15459 【MX-X25-T3】『FeOI-5』qjyxfgms](https://www.luogu.com.cn/problem/P15459) · 提高
- [P5301 [GXOI/GZOI2019] 宝牌一大堆](https://www.luogu.com.cn/problem/P5301) · 省选/NOI−
- [P10299 [CCC 2024 S5] Chocolate Bar Partition](https://www.luogu.com.cn/problem/P10299) · 省选/NOI−

**区间 DP**（20 题）

- [P1435 [IOI 2000] 回文字串](https://www.luogu.com.cn/problem/P1435) · 普及
- [P2426 删数](https://www.luogu.com.cn/problem/P2426) · 普及
- [P2858 [USACO06FEB] Treats for the Cows G/S](https://www.luogu.com.cn/problem/P2858) · 普及
- [P1622 释放囚犯](https://www.luogu.com.cn/problem/P1622) · 普及+/提高−
- [P2308 添加括号](https://www.luogu.com.cn/problem/P2308) · 普及+/提高−
- [P2686 老虎的题目](https://www.luogu.com.cn/problem/P2686) · 普及+/提高−
- [P3080 [USACO13MAR] The Cow Run G/S](https://www.luogu.com.cn/problem/P3080) · 普及+/提高−
- [P3205 [HNOI2010] 合唱队](https://www.luogu.com.cn/problem/P3205) · 普及+/提高−
- [P4290 [HAOI2008] 玩具取名](https://www.luogu.com.cn/problem/P4290) · 普及+/提高−
- [B4336 [中山市赛 2023] 永别](https://www.luogu.com.cn/problem/B4336) · 普及+/提高−
- [P4805 [CCC 2016] 合并饭团](https://www.luogu.com.cn/problem/P4805) · 普及+/提高−
- [P2217 [HAOI2007] 分割矩阵](https://www.luogu.com.cn/problem/P2217) · 提高
- [P3102 [USACO14FEB] Secret Code S](https://www.luogu.com.cn/problem/P3102) · 提高
- [P4539 [SCOI2006] zh_tree](https://www.luogu.com.cn/problem/P4539) · 提高
- [P2135 方块消除](https://www.luogu.com.cn/problem/P2135) · 提高+/省选−
- [P3607 [USACO17JAN] Subsequence Reversal P](https://www.luogu.com.cn/problem/P3607) · 提高+/省选−
- [P4766 [CERC2014] Outer space invaders](https://www.luogu.com.cn/problem/P4766) · 提高+/省选−
- [P3592 [POI 2015 R3] 洗车 Car washes](https://www.luogu.com.cn/problem/P3592) · 省选/NOI−
- [P4563 [JXOI2018] 守卫](https://www.luogu.com.cn/problem/P4563) · 省选/NOI−
- [P2145 [JSOI2007] 祖玛](https://www.luogu.com.cn/problem/P2145) · NOI/NOI+/CTSC

**计数类 DP**（20 题）

- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P1048 [NOIP 2005 普及组] 采药](https://www.luogu.com.cn/problem/P1048) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1060 [NOIP 2006 普及组] 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及−
- [P1077 [NOIP 2012 普及组] 摆花](https://www.luogu.com.cn/problem/P1077) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1130 红牌](https://www.luogu.com.cn/problem/P1130) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1203 [IOI 1993 / USACO1.1] 坏掉的项链 Broken Necklace](https://www.luogu.com.cn/problem/P1203) · 普及−
- [P1216 [IOI 1994 / USACO1.5] 数字三角形 Number Triangles](https://www.luogu.com.cn/problem/P1216) · 普及−
- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P1057 [NOIP 2008 普及组] 传球游戏](https://www.luogu.com.cn/problem/P1057) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1103 书本整理](https://www.luogu.com.cn/problem/P1103) · 普及
- [P1107 [BJWC2008] 雷涛的小猫](https://www.luogu.com.cn/problem/P1107) · 普及
- [P1108 [USACO99FALL] 低价购买](https://www.luogu.com.cn/problem/P1108) · 普及

**数位统计 DP**（20 题）

- [P10697 [SNCPC2024] 消失的数字](https://www.luogu.com.cn/problem/P10697) · 普及−
- [P14074 [GESP202509 五级] 有趣的数字和](https://www.luogu.com.cn/problem/P14074) · 普及
- [B3883 [信息与未来 2015] 求回文数（加强版）](https://www.luogu.com.cn/problem/B3883) · 普及+/提高−
- [P9002 [RC-07] 心跳](https://www.luogu.com.cn/problem/P9002) · 普及+/提高−
- [P14071 送礼](https://www.luogu.com.cn/problem/P14071) · 普及+/提高−
- [P2106 Sam 数](https://www.luogu.com.cn/problem/P2106) · 提高
- [P4124 [CQOI2016] 手机号码](https://www.luogu.com.cn/problem/P4124) · 提高
- [P6218 [USACO06NOV] Round Numbers S](https://www.luogu.com.cn/problem/P6218) · 提高
- [P9718 [EC Final 2022] Best Carry Player 2](https://www.luogu.com.cn/problem/P9718) · 提高
- [P11571 「chaynOI R1 T4」橙红色的鱼](https://www.luogu.com.cn/problem/P11571) · 提高
- [P13251 [GCJ 2014 #1B] New Lottery Game](https://www.luogu.com.cn/problem/P13251) · 提高
- [P1831 [ICPC 2010 Chengdu R] 杠杆数](https://www.luogu.com.cn/problem/P1831) · 提高+/省选−
- [P6400 [COI 2008] UMNOZAK](https://www.luogu.com.cn/problem/P6400) · 提高+/省选−
- [P16258 [DSTOI Round 0] 万分之一的光](https://www.luogu.com.cn/problem/P16258) · 提高+/省选−
- [P3283 [SCOI2013] 火柴棍数字](https://www.luogu.com.cn/problem/P3283) · 省选/NOI−
- [P5261 [JSOI2013] 数字理论](https://www.luogu.com.cn/problem/P5261) · 省选/NOI−
- [P7609 [THUPC 2021] 游戏](https://www.luogu.com.cn/problem/P7609) · 省选/NOI−
- [P9640 [SNCPC2019] Digit Mode](https://www.luogu.com.cn/problem/P9640) · 省选/NOI−
- [P13406 [GCJ 2010 #3] Different Sum](https://www.luogu.com.cn/problem/P13406) · 省选/NOI−
- [P13125 [GCJ 2019 Finals] Won't sum? Must now](https://www.luogu.com.cn/problem/P13125) · NOI/NOI+/CTSC

**状态压缩 DP**（20 题）

- [P1595 信封问题](https://www.luogu.com.cn/problem/P1595) · 普及−
- [P3052 [USACO12MAR] Cows in a Skyscraper G](https://www.luogu.com.cn/problem/P3052) · 普及
- [P1278 [COI 2001] 单词游戏](https://www.luogu.com.cn/problem/P1278) · 普及+/提高−
- [P1879 [USACO06NOV] Corn Fields G](https://www.luogu.com.cn/problem/P1879) · 普及+/提高−
- [P2460 [SDOI2007] 科比的比赛](https://www.luogu.com.cn/problem/P2460) · 普及+/提高−
- [P1539 [TJOI2011] 01矩阵](https://www.luogu.com.cn/problem/P1539) · 提高
- [P1648 看守](https://www.luogu.com.cn/problem/P1648) · 提高
- [P1896 [SCOI2005] 互不侵犯](https://www.luogu.com.cn/problem/P1896) · 提高
- [P2473 [SCOI2008] 奖励关](https://www.luogu.com.cn/problem/P2473) · 提高
- [P2831 [NOIP 2016 提高组] 愤怒的小鸟](https://www.luogu.com.cn/problem/P2831) · 提高
- [P2915 [USACO08NOV] Mixed Up Cows G](https://www.luogu.com.cn/problem/P2915) · 提高
- [P3070 [USACO13JAN] Island Travels G](https://www.luogu.com.cn/problem/P3070) · 提高
- [P3112 [USACO14DEC] Guard Mark G](https://www.luogu.com.cn/problem/P3112) · 提高
- [P1777 [ICPC 2009 Wuhan R] 帮助](https://www.luogu.com.cn/problem/P1777) · 提高+/省选−
- [P1817 棋盘染色](https://www.luogu.com.cn/problem/P1817) · 提高+/省选−
- [P2157 [SDOI2009] 学校食堂](https://www.luogu.com.cn/problem/P2157) · 提高+/省选−
- [P2322 [HNOI2006] 最短母串问题](https://www.luogu.com.cn/problem/P2322) · 提高+/省选−
- [P2238 逛庙会](https://www.luogu.com.cn/problem/P2238) · 省选/NOI−
- [P2465 [SDOI2008] 山贼集团](https://www.luogu.com.cn/problem/P2465) · 省选/NOI−
- [P2595 [ZJOI2009] 多米诺骨牌](https://www.luogu.com.cn/problem/P2595) · NOI/NOI+/CTSC

**树形 DP**（20 题）

- [P1352 没有上司的舞会](https://www.luogu.com.cn/problem/P1352) · 普及
- [P2016 [SEERC 2000] 战略游戏](https://www.luogu.com.cn/problem/P2016) · 普及
- [P2996 [USACO10NOV] Visiting Cows G](https://www.luogu.com.cn/problem/P2996) · 普及
- [P2015 二叉苹果树](https://www.luogu.com.cn/problem/P2015) · 普及+/提高−
- [P2458 [SDOI2006] 保安站岗](https://www.luogu.com.cn/problem/P2458) · 普及+/提高−
- [P2585 [ZJOI2006] 三色二叉树](https://www.luogu.com.cn/problem/P2585) · 普及+/提高−
- [P2986 [USACO10MAR] Great Cow Gathering G](https://www.luogu.com.cn/problem/P2986) · 普及+/提高−
- [P3047 [USACO12FEB] Nearby Cows G](https://www.luogu.com.cn/problem/P3047) · 普及+/提高−
- [P3174 [HAOI2009] 毛毛虫](https://www.luogu.com.cn/problem/P3174) · 普及+/提高−
- [P1270 “访问”美术馆](https://www.luogu.com.cn/problem/P1270) · 提高
- [P1453 城市环路](https://www.luogu.com.cn/problem/P1453) · 提高
- [P2279 [HNOI2003] 消防局的设立](https://www.luogu.com.cn/problem/P2279) · 提高
- [P2606 [ZJOI2010] 排列计数](https://www.luogu.com.cn/problem/P2606) · 提高
- [P2607 [ZJOI2008] 骑士](https://www.luogu.com.cn/problem/P2607) · 提高
- [P3177 [HAOI2015] 树上染色](https://www.luogu.com.cn/problem/P3177) · 提高
- [P3360 偷天换日](https://www.luogu.com.cn/problem/P3360) · 提高
- [P3237 [HNOI2014] 米特运输](https://www.luogu.com.cn/problem/P3237) · 提高+/省选−
- [P3262 [JLOI2015] 战争调度](https://www.luogu.com.cn/problem/P3262) · 省选/NOI−
- [P3267 [JLOI2016/SHOI2016] 侦察守卫](https://www.luogu.com.cn/problem/P3267) · 省选/NOI−
- [P3319 [SDOI2015] 嫁接树](https://www.luogu.com.cn/problem/P3319) · NOI/NOI+/CTSC

**记忆化搜索**（20 题）

- [P1464 [PacNW 1999] Function](https://www.luogu.com.cn/problem/P1464) · 普及−
- [P1434 [SHOI2002] 滑雪](https://www.luogu.com.cn/problem/P1434) · 普及
- [P1544 三倍经验](https://www.luogu.com.cn/problem/P1544) · 普及
- [P1854 [IOI 1999] 花店橱窗布置](https://www.luogu.com.cn/problem/P1854) · 普及
- [P2049 魔术棋子](https://www.luogu.com.cn/problem/P2049) · 普及
- [P2690 [USACO04NOV] Apple Catching G](https://www.luogu.com.cn/problem/P2690) · 普及
- [P4017 最大食物链计数](https://www.luogu.com.cn/problem/P4017) · 普及
- [P1685 游览](https://www.luogu.com.cn/problem/P1685) · 普及+/提高−
- [P2226 [HNOI2001] 遥控赛车比赛](https://www.luogu.com.cn/problem/P2226) · 普及+/提高−
- [P2890 [USACO07OPEN] Cheapest Palindrome G](https://www.luogu.com.cn/problem/P2890) · 普及+/提高−
- [P3609 [USACO17JAN] Hoof, Paper, Scissor G](https://www.luogu.com.cn/problem/P3609) · 普及+/提高−
- [P3627 [APIO2009] 抢掠计划](https://www.luogu.com.cn/problem/P3627) · 普及+/提高−
- [P2254 [NOI2005] 瑰丽华尔兹](https://www.luogu.com.cn/problem/P2254) · 提高
- [P2704 [NOI2001] 炮兵阵地](https://www.luogu.com.cn/problem/P2704) · 提高
- [P2991 [USACO10OPEN] Water Slides G](https://www.luogu.com.cn/problem/P2991) · 提高
- [P3539 [POI 2012] ROZ-Fibonacci Representation](https://www.luogu.com.cn/problem/P3539) · 提高+/省选−
- [P3953 [NOIP 2017 提高组] 逛公园](https://www.luogu.com.cn/problem/P3953) · 提高+/省选−
- [P3257 [JLOI2014] 天天酷跑](https://www.luogu.com.cn/problem/P3257) · 省选/NOI−
- [P3713 [BJOI2017] 机动训练](https://www.luogu.com.cn/problem/P3713) · 省选/NOI−
- [P4063 [JXOI2017] 数列](https://www.luogu.com.cn/problem/P4063) · 省选/NOI−

#### 状态与优化专题

**状态机模型**（20 题）

- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P1048 [NOIP 2005 普及组] 采药](https://www.luogu.com.cn/problem/P1048) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1060 [NOIP 2006 普及组] 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及−
- [P1077 [NOIP 2012 普及组] 摆花](https://www.luogu.com.cn/problem/P1077) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1130 红牌](https://www.luogu.com.cn/problem/P1130) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1203 [IOI 1993 / USACO1.1] 坏掉的项链 Broken Necklace](https://www.luogu.com.cn/problem/P1203) · 普及−
- [P1216 [IOI 1994 / USACO1.5] 数字三角形 Number Triangles](https://www.luogu.com.cn/problem/P1216) · 普及−
- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P1057 [NOIP 2008 普及组] 传球游戏](https://www.luogu.com.cn/problem/P1057) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1103 书本整理](https://www.luogu.com.cn/problem/P1103) · 普及
- [P1107 [BJWC2008] 雷涛的小猫](https://www.luogu.com.cn/problem/P1107) · 普及
- [P1108 [USACO99FALL] 低价购买](https://www.luogu.com.cn/problem/P1108) · 普及

**单调队列优化 DP**（20 题）

- [P1638 逛画展](https://www.luogu.com.cn/problem/P1638) · 普及
- [P1725 琪露诺](https://www.luogu.com.cn/problem/P1725) · 普及+/提高−
- [P5343 【XR-1】分块](https://www.luogu.com.cn/problem/P5343) · 普及+/提高−
- [P9509 『STA - R3』Aulvwc](https://www.luogu.com.cn/problem/P9509) · 普及+/提高−
- [P3092 [USACO13NOV] No Change G](https://www.luogu.com.cn/problem/P3092) · 提高
- [P1493 分梨子](https://www.luogu.com.cn/problem/P1493) · 提高
- [P5902 [IOI 2009] Salesman](https://www.luogu.com.cn/problem/P5902) · 提高
- [P7421 「PMOI-2」子序列](https://www.luogu.com.cn/problem/P7421) · 提高
- [P9848 [ICPC 2021 Nanjing R] Cloud Retainer's Game](https://www.luogu.com.cn/problem/P9848) · 提高
- [P4954 [USACO09OPEN] Tower of Hay G](https://www.luogu.com.cn/problem/P4954) · 提高+/省选−
- [P9400 「DBOI」Round 1 三班不一般](https://www.luogu.com.cn/problem/P9400) · 提高+/省选−
- [P10138 [USACO24JAN] Cowmpetency G](https://www.luogu.com.cn/problem/P10138) · 提高+/省选−
- [P4027 [NOI2007] 货币兑换](https://www.luogu.com.cn/problem/P4027) · 省选/NOI−
- [P6001 [CEOI 2016] popeala](https://www.luogu.com.cn/problem/P6001) · 省选/NOI−
- [P7483 50 年后的我们](https://www.luogu.com.cn/problem/P7483) · 省选/NOI−
- [P8145 [JRKSJ R4] kth](https://www.luogu.com.cn/problem/P8145) · 省选/NOI−
- [P8983 「DROI」Round 1 失控](https://www.luogu.com.cn/problem/P8983) · 省选/NOI−
- [P3229 [HNOI2013] 旅行](https://www.luogu.com.cn/problem/P3229) · NOI/NOI+/CTSC
- [P8194 [USACO22FEB] Phone Numbers P](https://www.luogu.com.cn/problem/P8194) · NOI/NOI+/CTSC
- [P9480 [NOI2023] 深搜](https://www.luogu.com.cn/problem/P9480) · NOI/NOI+/CTSC

**斜率优化 DP**（20 题）

- [B4281 [蓝桥杯青少年组国赛 2023] 月球疏散行动](https://www.luogu.com.cn/problem/B4281) · 提高
- [P2120 [ZJOI2007] 仓库建设](https://www.luogu.com.cn/problem/P2120) · 提高+/省选−
- [P3195 [HNOI2008] 玩具装箱](https://www.luogu.com.cn/problem/P3195) · 提高+/省选−
- [P3648 [APIO2014] 序列分割](https://www.luogu.com.cn/problem/P3648) · 提高+/省选−
- [P4360 [CEOI 2004] 锯木厂选址](https://www.luogu.com.cn/problem/P4360) · 提高+/省选−
- [P5785 [SDOI2012] 任务安排](https://www.luogu.com.cn/problem/P5785) · 提高+/省选−
- [P10979 任务安排 2](https://www.luogu.com.cn/problem/P10979) · 提高+/省选−
- [P2877 [USACO07JAN] Cow School G](https://www.luogu.com.cn/problem/P2877) · 省选/NOI−
- [P3438 [POI 2006] ZAB-Frogs](https://www.luogu.com.cn/problem/P3438) · 省选/NOI−
- [P4983 忘情](https://www.luogu.com.cn/problem/P4983) · 省选/NOI−
- [P5468 [NOI2019] 回家路线](https://www.luogu.com.cn/problem/P5468) · 省选/NOI−
- [P6047 丝之割](https://www.luogu.com.cn/problem/P6047) · 省选/NOI−
- [P7747 [COCI 2011/2012 #3] TRAKA](https://www.luogu.com.cn/problem/P7747) · 省选/NOI−
- [P8632 [蓝桥杯 2015 国 B] 居民集会](https://www.luogu.com.cn/problem/P8632) · 省选/NOI−
- [P9225 「PEOI Rd1」寻宝（treasure）](https://www.luogu.com.cn/problem/P9225) · 省选/NOI−
- [P10333 [UESTCPC 2024] 打字](https://www.luogu.com.cn/problem/P10333) · 省选/NOI−
- [P10652 [ROI 2017] 前往大都会 (Day 1)](https://www.luogu.com.cn/problem/P10652) · 省选/NOI−
- [P2305 [NOI2014] 购票](https://www.luogu.com.cn/problem/P2305) · NOI/NOI+/CTSC
- [P3571 [POI 2014] SUP-Supercomputer](https://www.luogu.com.cn/problem/P3571) · NOI/NOI+/CTSC
- [P5896 [IOI 2016] aliens](https://www.luogu.com.cn/problem/P5896) · NOI/NOI+/CTSC

#### 进阶模型

**基环树 DP**（20 题）

- [B3831 [NICA #2] 亘久不变](https://www.luogu.com.cn/problem/B3831) · 普及
- [P1922 女仆咖啡厅桌游吧](https://www.luogu.com.cn/problem/P1922) · 普及
- [P6037 Ryoku 的探索](https://www.luogu.com.cn/problem/P6037) · 普及+/提高−
- [P10693 [SNCPC2024] 换座位](https://www.luogu.com.cn/problem/P10693) · 普及+/提高−
- [P2018 消息传递](https://www.luogu.com.cn/problem/P2018) · 普及+/提高−
- [P3155 [CQOI2009] 叶子的染色](https://www.luogu.com.cn/problem/P3155) · 普及+/提高−
- [P4790 [BalticOI 2018] 多角恋](https://www.luogu.com.cn/problem/P4790) · 提高
- [P5022 [NOIP 2018 提高组] 旅行](https://www.luogu.com.cn/problem/P5022) · 提高
- [P6258 [ICPC 2019 WF] Hobson's Trains](https://www.luogu.com.cn/problem/P6258) · 提高
- [P10933 创世纪](https://www.luogu.com.cn/problem/P10933) · 提高
- [P1642 规划](https://www.luogu.com.cn/problem/P1642) · 提高
- [P6204 [USACO07CHN] Treasure G](https://www.luogu.com.cn/problem/P6204) · 提高+/省选−
- [P3673 小清新计数题](https://www.luogu.com.cn/problem/P3673) · 省选/NOI−
- [P5049 [NOIP 2018 提高组] 旅行 加强版](https://www.luogu.com.cn/problem/P5049) · 省选/NOI−
- [P8288 「DAOI R1」Fireworks](https://www.luogu.com.cn/problem/P8288) · 省选/NOI−
- [P8503 「CGOI-2」No mind to think](https://www.luogu.com.cn/problem/P8503) · 省选/NOI−
- [P9706 「TFOI R1」Ride the Wind and Waves](https://www.luogu.com.cn/problem/P9706) · 省选/NOI−
- [P3354 [IOI 2005] Riv 河流](https://www.luogu.com.cn/problem/P3354) · 省选/NOI−
- [P6700 [PA 2015 Final] Edycja](https://www.luogu.com.cn/problem/P6700) · NOI/NOI+/CTSC
- [P9201 「GMOI R2-T4」电子木鱼](https://www.luogu.com.cn/problem/P9201) · NOI/NOI+/CTSC

**四边形不等式优化**（20 题）

- [P16447 [XJTUPC 2026] ADOIAF](https://www.luogu.com.cn/problem/P16447) · 普及+/提高−
- [P3628 [APIO2010] 特别行动队](https://www.luogu.com.cn/problem/P3628) · 提高+/省选−
- [P4072 [SDOI2016] 征途](https://www.luogu.com.cn/problem/P4072) · 提高+/省选−
- [P1912 [NOI2009] 诗人小G](https://www.luogu.com.cn/problem/P1912) · 省选/NOI−
- [P3515 [POI 2011] Lightning Conductor](https://www.luogu.com.cn/problem/P3515) · 省选/NOI−
- [P4767 [IOI 2000] 邮局 加强版](https://www.luogu.com.cn/problem/P4767) · 省选/NOI−
- [P5503 [JSOI2016] 灯塔](https://www.luogu.com.cn/problem/P5503) · 省选/NOI−
- [P6173 [USACO16FEB] Circular Barn P](https://www.luogu.com.cn/problem/P6173) · 省选/NOI−
- [P6918 [ICPC 2016 WF] Branch Assignment](https://www.luogu.com.cn/problem/P6918) · 省选/NOI−
- [P7998 [WFOI - 01] 猜数（guess）](https://www.luogu.com.cn/problem/P7998) · 省选/NOI−
- [P10538 [APIO2024] 星际列车](https://www.luogu.com.cn/problem/P10538) · 省选/NOI−
- [P10769 「CROI · R2」公交接驳](https://www.luogu.com.cn/problem/P10769) · 省选/NOI−
- [P10861 [HBCPC2024] MACARON Likes Happy Endings](https://www.luogu.com.cn/problem/P10861) · 省选/NOI−
- [P11023 [COTS 2020] 王国 Kraljevstvo](https://www.luogu.com.cn/problem/P11023) · 省选/NOI−
- [P14349 [JOISC 2019] 蛋糕 3 / Cake 3](https://www.luogu.com.cn/problem/P14349) · 省选/NOI−
- [P8864 「KDOI-03」序列变换](https://www.luogu.com.cn/problem/P8864) · NOI/NOI+/CTSC
- [P9732 [CEOI 2023] Trade](https://www.luogu.com.cn/problem/P9732) · NOI/NOI+/CTSC
- [P14471 [集训队互测 2025] 火花](https://www.luogu.com.cn/problem/P14471) · NOI/NOI+/CTSC
- [P17319 [ICPC 2018 Nanjing R] Tournament](https://www.luogu.com.cn/problem/P17319) · NOI/NOI+/CTSC
- [P17868 [FJCPC 2026] 胖虎与线段树](https://www.luogu.com.cn/problem/P17868) · NOI/NOI+/CTSC

**插头 DP**（20 题）

- [P2228 [HNOI2001] 洋洋吃蛋糕](https://www.luogu.com.cn/problem/P2228) · 提高
- [P11861 [CCC 2025 Senior] 写作业 / To-Do List](https://www.luogu.com.cn/problem/P11861) · 提高
- [P17388 [PacNW 2025] Server Room](https://www.luogu.com.cn/problem/P17388) · 提高+/省选−
- [P17847 猫猫的表白小作文](https://www.luogu.com.cn/problem/P17847) · 提高+/省选−
- [P3886 [JLOI2009] 神秘的生物](https://www.luogu.com.cn/problem/P3886) · 省选/NOI−
- [P7689 [CEOI 2002] Bugs Integrated,Inc.](https://www.luogu.com.cn/problem/P7689) · 省选/NOI−
- [P8352 [SDOI/SXOI2022] 小 N 的独立集](https://www.luogu.com.cn/problem/P8352) · 省选/NOI−
- [P16003 [ICPC 2020 NAC] Editing Explosion](https://www.luogu.com.cn/problem/P16003) · 省选/NOI−
- [P3991 [BJOI2017] 喷式水战改](https://www.luogu.com.cn/problem/P3991) · 省选/NOI−
- [P4751 【模板】动态 DP（加强版）](https://www.luogu.com.cn/problem/P4751) · 省选/NOI−
- [P8820 [CSP-S 2022] 数据传输](https://www.luogu.com.cn/problem/P8820) · 省选/NOI−
- [P10437 [JOIST 2024] JOI 之旅 / JOI Tour](https://www.luogu.com.cn/problem/P10437) · 省选/NOI−
- [P14468 [COCI 2025/2026 #1] 和谐 / Harmonija](https://www.luogu.com.cn/problem/P14468) · 省选/NOI−
- [P2289 [HNOI2004] 邮递员](https://www.luogu.com.cn/problem/P2289) · NOI/NOI+/CTSC
- [P3272 [SCOI2011] 地板](https://www.luogu.com.cn/problem/P3272) · NOI/NOI+/CTSC
- [P5347 【XR-1】俄罗斯方块](https://www.luogu.com.cn/problem/P5347) · NOI/NOI+/CTSC
- [P11715 [清华集训 2014] 简单回路](https://www.luogu.com.cn/problem/P11715) · NOI/NOI+/CTSC
- [P8497 [NOI2022] 移除石子](https://www.luogu.com.cn/problem/P8497) · NOI/NOI+/CTSC
- [P6666 [清华集训 2016] 数据交互](https://www.luogu.com.cn/problem/P6666) · NOI/NOI+/CTSC
- [P17909 「LXQOI R2 D」退潮](https://www.luogu.com.cn/problem/P17909) · NOI/NOI+/CTSC

### 6 贪心（80 题）

**贪心策略与正确性证明**（20 题）

- [P1639 [USACO18FEB] Teleportation B](https://www.luogu.com.cn/problem/P1639) · 入门
- [P1181 数列分段 Section I](https://www.luogu.com.cn/problem/P1181) · 普及−
- [P1223 排队接水](https://www.luogu.com.cn/problem/P1223) · 普及−
- [P1459 [IOI 1996 / USACO2.1] 三值的排序 Sorting a Three-Valued Sequence](https://www.luogu.com.cn/problem/P1459) · 普及−
- [P1603 斯诺登的密码](https://www.luogu.com.cn/problem/P1603) · 普及−
- [P1755 斐波那契的拆分](https://www.luogu.com.cn/problem/P1755) · 普及−
- [P1968 [CHCI 2001 Regional Competition Seniors] 美元汇率](https://www.luogu.com.cn/problem/P1968) · 普及−
- [P1056 [NOIP 2008 普及组] 排座椅](https://www.luogu.com.cn/problem/P1056) · 普及
- [P1233 [ICPC 2001 Taejon R] 木棍加工](https://www.luogu.com.cn/problem/P1233) · 普及
- [P1324 矩形分割](https://www.luogu.com.cn/problem/P1324) · 普及
- [P1369 矩形](https://www.luogu.com.cn/problem/P1369) · 普及
- [P1609 最小回文数](https://www.luogu.com.cn/problem/P1609) · 普及
- [P1684 考验](https://www.luogu.com.cn/problem/P1684) · 普及
- [P1969 [NOIP 2013 提高组] 积木大赛](https://www.luogu.com.cn/problem/P1969) · 普及
- [P1766 液体滴落](https://www.luogu.com.cn/problem/P1766) · 普及+/提高−
- [P1080 [NOIP 2012 提高组] 国王游戏](https://www.luogu.com.cn/problem/P1080) · 提高
- [P1315 [NOIP 2011 提高组] 观光公交](https://www.luogu.com.cn/problem/P1315) · 提高
- [P1709 [SEERC 2003 / USACO5.5] 隐藏口令 Hidden Password](https://www.luogu.com.cn/problem/P1709) · 提高
- [P1937 [USACO10MAR] Barn Allocation G](https://www.luogu.com.cn/problem/P1937) · 提高
- [P1915 [NOI2010] 成长快乐](https://www.luogu.com.cn/problem/P1915) · NOI/NOI+/CTSC

**排序贪心、区间贪心**（20 题）

- [P1031 [NOIP 2002 提高组] 均分纸牌](https://www.luogu.com.cn/problem/P1031) · 普及−
- [P1190 [NOIP 2010 普及组] 接水问题](https://www.luogu.com.cn/problem/P1190) · 普及−
- [P1376 [USACO05MAR] Yogurt factory 机器工厂](https://www.luogu.com.cn/problem/P1376) · 普及−
- [P1478 陶陶摘苹果（升级版）](https://www.luogu.com.cn/problem/P1478) · 普及−
- [P1589 [USACO05OPEN] 泥泞路](https://www.luogu.com.cn/problem/P1589) · 普及−
- [P1824 [USACO05FEB] 进击的奶牛 Aggressive Cows G](https://www.luogu.com.cn/problem/P1824) · 普及−
- [P1007 独木桥](https://www.luogu.com.cn/problem/P1007) · 普及
- [P1167 刷题](https://www.luogu.com.cn/problem/P1167) · 普及
- [P1249 最大乘积](https://www.luogu.com.cn/problem/P1249) · 普及
- [P1325 [ICPC 2002 Beijing R] 雷达安装](https://www.luogu.com.cn/problem/P1325) · 普及
- [P1338 末日的传说](https://www.luogu.com.cn/problem/P1338) · 普及
- [P1412 经营与开发](https://www.luogu.com.cn/problem/P1412) · 普及
- [P1658 购物](https://www.luogu.com.cn/problem/P1658) · 普及
- [P1842 [USACO05NOV] 奶牛玩杂技](https://www.luogu.com.cn/problem/P1842) · 普及
- [P1686 挑战](https://www.luogu.com.cn/problem/P1686) · 普及+/提高−
- [P1248 加工生产调度](https://www.luogu.com.cn/problem/P1248) · 提高
- [P1269 信号放大器](https://www.luogu.com.cn/problem/P1269) · 提高
- [P1607 [USACO09FEB] Fair Shuttle G](https://www.luogu.com.cn/problem/P1607) · 提高
- [P1899 魔法物品](https://www.luogu.com.cn/problem/P1899) · 提高
- [P1752 点菜](https://www.luogu.com.cn/problem/P1752) · 省选/NOI−

**哈夫曼类问题**（20 题）

- [P1109 学生分组](https://www.luogu.com.cn/problem/P1109) · 普及−
- [P1208 [USACO1.3] 混合牛奶 Mixing Milk](https://www.luogu.com.cn/problem/P1208) · 普及−
- [P1515 旅行](https://www.luogu.com.cn/problem/P1515) · 普及−
- [P1610 鸿山洞的灯](https://www.luogu.com.cn/problem/P1610) · 普及−
- [P1711 [USACO18FEB] Taming the Herd B](https://www.luogu.com.cn/problem/P1711) · 普及−
- [P1873 [COCI 2011/2012 #5] EKO / 砍树](https://www.luogu.com.cn/problem/P1873) · 普及−
- [P1199 [NOIP 2010 普及组] 三国游戏](https://www.luogu.com.cn/problem/P1199) · 普及
- [P1281 [CERC1998] 书的复制](https://www.luogu.com.cn/problem/P1281) · 普及
- [P1336 最佳课题选择](https://www.luogu.com.cn/problem/P1336) · 普及
- [P1404 平均数](https://www.luogu.com.cn/problem/P1404) · 普及
- [P1694 [USACO19FEB] The Great Revegetation B](https://www.luogu.com.cn/problem/P1694) · 普及
- [P1012 [NOIP 1998 提高组] 拼数](https://www.luogu.com.cn/problem/P1012) · 普及+/提高−
- [P1809 过河问题](https://www.luogu.com.cn/problem/P1809) · 普及+/提高−
- [P2168 [NOI2015] 荷马史诗](https://www.luogu.com.cn/problem/P2168) · 提高
- [P1254 扇区填数](https://www.luogu.com.cn/problem/P1254) · 提高
- [P1561 [USACO12JAN] Mountain Climbing S](https://www.luogu.com.cn/problem/P1561) · 提高
- [P1846 [BalkanOI 2004] 游戏](https://www.luogu.com.cn/problem/P1846) · 提高
- [P6915 [ICPC 2015 WF] Weather Report](https://www.luogu.com.cn/problem/P6915) · 省选/NOI−
- [P9969 [THUPC 2024 初赛] 分治乘法](https://www.luogu.com.cn/problem/P9969) · 省选/NOI−
- [P1173 [NOI2016] 网格](https://www.luogu.com.cn/problem/P1173) · 省选/NOI−

**反悔贪心等扩展模型**（20 题）

- [P1016 [NOIP 1999 普及组/提高组] 旅行家的预算](https://www.luogu.com.cn/problem/P1016) · 普及
- [P14361 [CSP-S 2025] 社团招新](https://www.luogu.com.cn/problem/P14361) · 普及
- [P8769 [蓝桥杯 2021 国 C] 巧克力](https://www.luogu.com.cn/problem/P8769) · 普及+/提高−
- [P2748 [USACO16OPEN] Landscaping P](https://www.luogu.com.cn/problem/P2748) · 提高
- [P3545 [POI 2012] HUR-Warehouse Store](https://www.luogu.com.cn/problem/P3545) · 提高
- [P11268 【MX-S5-T2】买东西题](https://www.luogu.com.cn/problem/P11268) · 提高
- [P11301 [NOISG 2021 Finals] Password](https://www.luogu.com.cn/problem/P11301) · 提高
- [P11457 [USACO24DEC] Job Completion G](https://www.luogu.com.cn/problem/P11457) · 提高
- [P12916 [POI 2021/2022 R1] 剪辑师 / Montażysta](https://www.luogu.com.cn/problem/P12916) · 提高
- [P13882 [蓝桥杯 2023 省 Java A] 小蓝的旅行计划](https://www.luogu.com.cn/problem/P13882) · 提高
- [P14097 [POCamp 2022] 救火 / Brinnande träd](https://www.luogu.com.cn/problem/P14097) · 提高
- [P4823 [TJOI2013] 拯救小矮人](https://www.luogu.com.cn/problem/P4823) · 提高+/省选−
- [P14374 [JOISC 2018] 糖果 / Candies](https://www.luogu.com.cn/problem/P14374) · 提高+/省选−
- [P4577 [FJOI2018] 领导集团问题](https://www.luogu.com.cn/problem/P4577) · 省选/NOI−
- [P4597 序列 sequence](https://www.luogu.com.cn/problem/P4597) · 省选/NOI−
- [P5633 最小度限制生成树](https://www.luogu.com.cn/problem/P5633) · 省选/NOI−
- [P7219 [JOISC 2020] 星座 3](https://www.luogu.com.cn/problem/P7219) · 省选/NOI−
- [P10736 [SEERC 2020] Archeologists](https://www.luogu.com.cn/problem/P10736) · 省选/NOI−
- [P11710 「KTSC 2020 R2」一二三](https://www.luogu.com.cn/problem/P11710) · 省选/NOI−
- [P4217 [CTSC2010] 产品销售](https://www.luogu.com.cn/problem/P4217) · NOI/NOI+/CTSC

### 7 计算几何（159 题）

**二维计算几何基础**（20 题）

- [P3508 [POI 2010] LAT-Lamp](https://www.luogu.com.cn/problem/P3508) · 暂无评定
- [P4326 [COCI 2006/2007 #1] Herman](https://www.luogu.com.cn/problem/P4326) · 入门
- [P1355 神秘大三角](https://www.luogu.com.cn/problem/P1355) · 普及
- [P16709 离乡](https://www.luogu.com.cn/problem/P16709) · 普及
- [P1153 点和线](https://www.luogu.com.cn/problem/P1153) · 普及+/提高−
- [P15317 [VKOSHP 2025] Two Skew Roads](https://www.luogu.com.cn/problem/P15317) · 普及+/提高−
- [P1429 平面最近点对（加强版）](https://www.luogu.com.cn/problem/P1429) · 提高
- [P2742 【模板】二维凸包 / [USACO5.1] 圈奶牛Fencing the Cows](https://www.luogu.com.cn/problem/P2742) · 提高
- [P6679 [COCI 2019/2020 #2] Zvijezda](https://www.luogu.com.cn/problem/P6679) · 提高
- [P5428 [USACO19OPEN] Cow Steeplechase II S](https://www.luogu.com.cn/problem/P5428) · 提高
- [P17841 Integral](https://www.luogu.com.cn/problem/P17841) · 提高+/省选−
- [P1995 [NOI2011] 智能车比赛](https://www.luogu.com.cn/problem/P1995) · 省选/NOI−
- [P2588 [ZJOI2008] Risk](https://www.luogu.com.cn/problem/P2588) · 省选/NOI−
- [P3428 [POI 2005] AKC-Special Forces Manoeuvres](https://www.luogu.com.cn/problem/P3428) · 省选/NOI−
- [P1224 [NOI2013] 向量内积](https://www.luogu.com.cn/problem/P1224) · 省选/NOI−
- [P4455 [CQOI2018] 社交网络](https://www.luogu.com.cn/problem/P4455) · 省选/NOI−
- [P17542 [JAG 2026 Summer Camp #2] Brace for Impact!](https://www.luogu.com.cn/problem/P17542) · 省选/NOI−
- [P3297 [SDOI2013] 逃考](https://www.luogu.com.cn/problem/P3297) · NOI/NOI+/CTSC
- [P14158 [ICPC 2022 Nanjing R] 三角形](https://www.luogu.com.cn/problem/P14158) · NOI/NOI+/CTSC
- [P4723 【模板】常系数齐次线性递推](https://www.luogu.com.cn/problem/P4723) · NOI/NOI+/CTSC

**二维凸包**（20 题）

- [P1337 [JSOI2004] 平衡点 / 吊打XXX](https://www.luogu.com.cn/problem/P1337) · 提高
- [P2924 [USACO08DEC] Largest Fence G](https://www.luogu.com.cn/problem/P2924) · 提高
- [P3194 [HNOI2008] 水平可见直线](https://www.luogu.com.cn/problem/P3194) · 提高
- [P3829 [SHOI2012] 信用卡凸包](https://www.luogu.com.cn/problem/P3829) · 提高+/省选−
- [P1452 [USACO03FALL] Beauty Contest G](https://www.luogu.com.cn/problem/P1452) · 省选/NOI−
- [P3122 [USACO15FEB] Fencing the Herd G](https://www.luogu.com.cn/problem/P3122) · 省选/NOI−
- [P3222 [HNOI2012] 射箭](https://www.luogu.com.cn/problem/P3222) · 省选/NOI−
- [P3299 [SDOI2013] 保护出题人](https://www.luogu.com.cn/problem/P3299) · 省选/NOI−
- [P3442 [POI 2006] NAJ-The Invasion](https://www.luogu.com.cn/problem/P3442) · 省选/NOI−
- [P4049 [JSOI2007] 合金](https://www.luogu.com.cn/problem/P4049) · 省选/NOI−
- [P4490 [CTSC2009] 魔幻花园](https://www.luogu.com.cn/problem/P4490) · 省选/NOI−
- [P4756 Added Sequence](https://www.luogu.com.cn/problem/P4756) · 省选/NOI−
- [P5936 [POI 1999 R2] 飞弹](https://www.luogu.com.cn/problem/P5936) · 省选/NOI−
- [P5980 [PA 2019] Herbata](https://www.luogu.com.cn/problem/P5980) · 省选/NOI−
- [P7028 [NWRRC 2017] Joker](https://www.luogu.com.cn/problem/P7028) · 省选/NOI−
- [P7397 雨水收集系统（2021 CoE-I E）](https://www.luogu.com.cn/problem/P7397) · 省选/NOI−
- [P4118 [Ynoi2018] 末日时在做什么？有没有空？可以来拯救吗？](https://www.luogu.com.cn/problem/P4118) · NOI/NOI+/CTSC
- [P5114 八月脸](https://www.luogu.com.cn/problem/P5114) · NOI/NOI+/CTSC
- [P6362 平面欧几里得最小生成树](https://www.luogu.com.cn/problem/P6362) · NOI/NOI+/CTSC
- [P7294 [USACO21JAN] Minimum Cost Paths P](https://www.luogu.com.cn/problem/P7294) · NOI/NOI+/CTSC

**半平面交**（15 题）

- [P5696 [CTSC1998] 监视摄像机](https://www.luogu.com.cn/problem/P5696) · 提高
- [P10557 [ICPC 2024 Xi'an I] Dumb Robot](https://www.luogu.com.cn/problem/P10557) · 提高
- [P2600 [ZJOI2008] 瞭望塔](https://www.luogu.com.cn/problem/P2600) · 省选/NOI−
- [P3256 [JLOI2013] 赛车](https://www.luogu.com.cn/problem/P3256) · 省选/NOI−
- [P3493 [POI 2009] WSP-Island](https://www.luogu.com.cn/problem/P3493) · 省选/NOI−
- [P4196 【模板】半平面交 / [CQOI2006] 凸多边形](https://www.luogu.com.cn/problem/P4196) · 省选/NOI−
- [P5928 [清华集训 2014] 文学](https://www.luogu.com.cn/problem/P5928) · 省选/NOI−
- [P11264 [COTS 2018] 逃遁 Bijeg](https://www.luogu.com.cn/problem/P11264) · 省选/NOI−
- [P3222 [HNOI2012] 射箭](https://www.luogu.com.cn/problem/P3222) · 省选/NOI−
- [P7397 雨水收集系统（2021 CoE-I E）](https://www.luogu.com.cn/problem/P7397) · 省选/NOI−
- [P4250 [SCOI2015] 小凸想跑步](https://www.luogu.com.cn/problem/P4250) · NOI/NOI+/CTSC
- [P4642 [BJWC2008] 方程](https://www.luogu.com.cn/problem/P4642) · NOI/NOI+/CTSC
- [P9675 [ICPC 2022 Jinan R] Shortest Path](https://www.luogu.com.cn/problem/P9675) · NOI/NOI+/CTSC
- [P15084 [ICPC 2024 Chengdu R] Two Convex Holes](https://www.luogu.com.cn/problem/P15084) · NOI/NOI+/CTSC
- [P3297 [SDOI2013] 逃考](https://www.luogu.com.cn/problem/P3297) · NOI/NOI+/CTSC

**最小圆覆盖**（20 题）

- [P1652 圆](https://www.luogu.com.cn/problem/P1652) · 普及−
- [P17265 [ICPC 2017 Urumqi R] The Mountain](https://www.luogu.com.cn/problem/P17265) · 普及−
- [P2313 [HNOI2005] 汤姆的游戏](https://www.luogu.com.cn/problem/P2313) · 普及
- [P2735 [USACO3.4] 网 Electric Fences](https://www.luogu.com.cn/problem/P2735) · 普及
- [P6614 蛋糕 Cake](https://www.luogu.com.cn/problem/P6614) · 普及
- [P2013 无线电测向](https://www.luogu.com.cn/problem/P2013) · 普及+/提高−
- [P12144 [蓝桥杯 2025 省 A] 地雷阵](https://www.luogu.com.cn/problem/P12144) · 普及+/提高−
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P2116 [NEERC 2001] 城墙](https://www.luogu.com.cn/problem/P2116) · 提高
- [P4675 [BalticOI 2016] Park (day1)](https://www.luogu.com.cn/problem/P4675) · 提高
- [P8854 [POI 2002 R1] 超级马](https://www.luogu.com.cn/problem/P8854) · 提高+/省选−
- [P1222 三角形](https://www.luogu.com.cn/problem/P1222) · 省选/NOI−
- [P1742 最小圆覆盖](https://www.luogu.com.cn/problem/P1742) · 省选/NOI−
- [P2333 [SCOI2006] 一孔之见](https://www.luogu.com.cn/problem/P2333) · 省选/NOI−
- [P2533 [AHOI2012] 信号塔](https://www.luogu.com.cn/problem/P2533) · 省选/NOI−
- [P3219 [HNOI2012] 三角形覆盖问题](https://www.luogu.com.cn/problem/P3219) · 省选/NOI−
- [P12506 [ROI 2025 Day2] 沼泽里的青蛙](https://www.luogu.com.cn/problem/P12506) · 省选/NOI−
- [P3316 [SDOI2014] 里面还是外面](https://www.luogu.com.cn/problem/P3316) · NOI/NOI+/CTSC
- [P5600 【XR-4】尺规作图](https://www.luogu.com.cn/problem/P5600) · NOI/NOI+/CTSC
- [P17095 [ICPC 2017 Qingdao R] Enclosure of Land and Water](https://www.luogu.com.cn/problem/P17095) · NOI/NOI+/CTSC

**三维计算几何基础**（9 题）

- [P2287 [HNOI2004] 最佳包裹](https://www.luogu.com.cn/problem/P2287) · 省选/NOI−
- [P15104 [ICPC 2025 LAC] Just Look Up](https://www.luogu.com.cn/problem/P15104) · 省选/NOI−
- [P4080 [SDOI2016] 平凡的骰子](https://www.luogu.com.cn/problem/P4080) · NOI/NOI+/CTSC
- [P4502 [ZJOI2018] 保镖](https://www.luogu.com.cn/problem/P4502) · NOI/NOI+/CTSC
- [P4724 【模板】三维凸包](https://www.luogu.com.cn/problem/P4724) · NOI/NOI+/CTSC
- [P9141 [THUPC 2023 初赛] 乱西星上的空战](https://www.luogu.com.cn/problem/P9141) · NOI/NOI+/CTSC
- [P13184 [GCJ 2017 Finals] Teleporters](https://www.luogu.com.cn/problem/P13184) · NOI/NOI+/CTSC
- [P13946 [EC Final 2019] Moon](https://www.luogu.com.cn/problem/P13946) · NOI/NOI+/CTSC
- [P16143 [ICPC 2017 NAIPC] Stars in a Can](https://www.luogu.com.cn/problem/P16143) · NOI/NOI+/CTSC

**三维凸包**（9 题）

- [P2287 [HNOI2004] 最佳包裹](https://www.luogu.com.cn/problem/P2287) · 省选/NOI−
- [P15104 [ICPC 2025 LAC] Just Look Up](https://www.luogu.com.cn/problem/P15104) · 省选/NOI−
- [P4080 [SDOI2016] 平凡的骰子](https://www.luogu.com.cn/problem/P4080) · NOI/NOI+/CTSC
- [P4502 [ZJOI2018] 保镖](https://www.luogu.com.cn/problem/P4502) · NOI/NOI+/CTSC
- [P4724 【模板】三维凸包](https://www.luogu.com.cn/problem/P4724) · NOI/NOI+/CTSC
- [P9141 [THUPC 2023 初赛] 乱西星上的空战](https://www.luogu.com.cn/problem/P9141) · NOI/NOI+/CTSC
- [P13184 [GCJ 2017 Finals] Teleporters](https://www.luogu.com.cn/problem/P13184) · NOI/NOI+/CTSC
- [P13946 [EC Final 2019] Moon](https://www.luogu.com.cn/problem/P13946) · NOI/NOI+/CTSC
- [P16143 [ICPC 2017 NAIPC] Stars in a Can](https://www.luogu.com.cn/problem/P16143) · NOI/NOI+/CTSC

**旋转卡壳**（13 题）

- [P6247 [SDOI2012] 最近最远点对](https://www.luogu.com.cn/problem/P6247) · 提高+/省选−
- [P16223 【模板】旋转卡壳/最远点对](https://www.luogu.com.cn/problem/P16223) · 提高+/省选−
- [P3187 [HNOI2007] 最小矩形覆盖](https://www.luogu.com.cn/problem/P3187) · 省选/NOI−
- [P4166 [SCOI2007] 最大土地面积](https://www.luogu.com.cn/problem/P4166) · 省选/NOI−
- [P4357 [CQOI2016] K 远点对](https://www.luogu.com.cn/problem/P4357) · 省选/NOI−
- [P8000 [WFOI - 01] 循环节（circle）](https://www.luogu.com.cn/problem/P8000) · 省选/NOI−
- [P8222 [WFOI - 02] I wanna escape the shadow（阴影）](https://www.luogu.com.cn/problem/P8222) · 省选/NOI−
- [P11441 [Code+#6] 进阶法师](https://www.luogu.com.cn/problem/P11441) · 省选/NOI−
- [P13303 [GCJ 2013 Finals] Drummer](https://www.luogu.com.cn/problem/P13303) · 省选/NOI−
- [P13335 [GCJ 2012 Finals] Twirling Towards Freedom](https://www.luogu.com.cn/problem/P13335) · 省选/NOI−
- [P14498 [NCPC 2025] Dune Dash](https://www.luogu.com.cn/problem/P14498) · 省选/NOI−
- [P14802 [CCPC 2024 哈尔滨站] 凹包](https://www.luogu.com.cn/problem/P14802) · 省选/NOI−
- [P1452 [USACO03FALL] Beauty Contest G](https://www.luogu.com.cn/problem/P1452) · 省选/NOI−

**三角剖分**（20 题）

- [P1652 圆](https://www.luogu.com.cn/problem/P1652) · 普及−
- [P1183 多边形的面积](https://www.luogu.com.cn/problem/P1183) · 普及
- [P2358 蚂蚁搬家](https://www.luogu.com.cn/problem/P2358) · 普及
- [P2785 物理1（phsic1）- 磁通量](https://www.luogu.com.cn/problem/P2785) · 普及
- [P1142 [ECNA 1994] 轰炸](https://www.luogu.com.cn/problem/P1142) · 普及
- [P1325 [ICPC 2002 Beijing R] 雷达安装](https://www.luogu.com.cn/problem/P1325) · 普及
- [P1355 神秘大三角](https://www.luogu.com.cn/problem/P1355) · 普及
- [P2313 [HNOI2005] 汤姆的游戏](https://www.luogu.com.cn/problem/P2313) · 普及
- [P2735 [USACO3.4] 网 Electric Fences](https://www.luogu.com.cn/problem/P2735) · 普及
- [P1034 [NOIP 2002 提高组] 矩形覆盖](https://www.luogu.com.cn/problem/P1034) · 普及+/提高−
- [P1302 [CEOI 1998] 可见矩形](https://www.luogu.com.cn/problem/P1302) · 普及+/提高−
- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1153 点和线](https://www.luogu.com.cn/problem/P1153) · 普及+/提高−
- [P1863 独眼兔](https://www.luogu.com.cn/problem/P1863) · 提高
- [P2589 [ZJOI2006] 碗的叠放](https://www.luogu.com.cn/problem/P2589) · 提高
- [P1691 [ICPC 2016 WF] Oil](https://www.luogu.com.cn/problem/P1691) · 省选/NOI−
- [P2510 [HAOI2008] 下落的圆盘](https://www.luogu.com.cn/problem/P2510) · 省选/NOI−
- [P3061 [USACO12DEC] Crazy Fences S](https://www.luogu.com.cn/problem/P3061) · 省选/NOI−
- [P3217 [HNOI2011] 数矩形](https://www.luogu.com.cn/problem/P3217) · 省选/NOI−
- [P3476 [POI 2008] TRO-Triangles](https://www.luogu.com.cn/problem/P3476) · 省选/NOI−

**扫描线**（20 题）

- [P6278 [USACO20OPEN] Haircut G](https://www.luogu.com.cn/problem/P6278) · 普及+/提高−
- [P1856 [IOI 1998 / USACO5.5] 矩形周长 Picture](https://www.luogu.com.cn/problem/P1856) · 提高
- [P3431 [POI 2005] AUT-The Bus](https://www.luogu.com.cn/problem/P3431) · 提高
- [P3582 [POI 2015 R1] 影迷 Movie-goer](https://www.luogu.com.cn/problem/P3582) · 提高
- [P3875 [TJOI2010] 被污染的河流](https://www.luogu.com.cn/problem/P3875) · 提高
- [P5490 【模板】扫描线 & 矩形面积并](https://www.luogu.com.cn/problem/P5490) · 提高
- [P5816 [CQOI2010] 内部白点](https://www.luogu.com.cn/problem/P5816) · 提高
- [P5938 [POI 1999 R3] 祭坛问题](https://www.luogu.com.cn/problem/P5938) · 提高
- [P3108 [USACO14OPEN] Cow Optics G](https://www.luogu.com.cn/problem/P3108) · 省选/NOI−
- [P3576 [POI 2014] MRO-Ant colony](https://www.luogu.com.cn/problem/P3576) · 省选/NOI−
- [P3863 序列](https://www.luogu.com.cn/problem/P3863) · 省选/NOI−
- [P3997 [SHOI2013] 扇形面积并](https://www.luogu.com.cn/problem/P3997) · 省选/NOI−
- [P4488 [BJWC2018] Kreuzsummen](https://www.luogu.com.cn/problem/P4488) · 省选/NOI−
- [P4633 [POI 2004] WYS](https://www.luogu.com.cn/problem/P4633) · 省选/NOI−
- [P4876 [USACO14MAR] The Lazy Cow G](https://www.luogu.com.cn/problem/P4876) · 省选/NOI−
- [P5070 [Ynoi Easy Round 2015] 即便看不到未来](https://www.luogu.com.cn/problem/P5070) · 省选/NOI−
- [P5302 [GXOI/GZOI2019] 特技飞行](https://www.luogu.com.cn/problem/P5302) · 省选/NOI−
- [P5524 [Ynoi2012] NOIP2015 充满了希望](https://www.luogu.com.cn/problem/P5524) · 省选/NOI−
- [P5979 [PA 2014] Druzyny](https://www.luogu.com.cn/problem/P5979) · 省选/NOI−
- [P6106 [Ynoi2010] Self Adjusting Top Tree](https://www.luogu.com.cn/problem/P6106) · NOI/NOI+/CTSC

**自适应辛普森积分**（13 题）

- [P17050 [NWERC 2022] 翻瓶挑战 / Bottle Flip](https://www.luogu.com.cn/problem/P17050) · 普及+/提高−
- [P12037 [USTCPC 2025] 数学分析](https://www.luogu.com.cn/problem/P12037) · 普及+/提高−
- [P4525 【模板】自适应辛普森法 1](https://www.luogu.com.cn/problem/P4525) · 提高+/省选−
- [P3343 [ZJOI2015] 地震后的幻想乡](https://www.luogu.com.cn/problem/P3343) · 省选/NOI−
- [P4526 【模板】自适应辛普森法 2](https://www.luogu.com.cn/problem/P4526) · 省选/NOI−
- [P10624 [ICPC 2013 WF] Pollution Solution](https://www.luogu.com.cn/problem/P10624) · 省选/NOI−
- [P16965 [SCCPC 2026] 星系观测计划](https://www.luogu.com.cn/problem/P16965) · 省选/NOI−
- [P4725 【模板】多项式对数函数（多项式 ln）](https://www.luogu.com.cn/problem/P4725) · 省选/NOI−
- [P3779 [SDOI2017] 龙与地下城](https://www.luogu.com.cn/problem/P3779) · NOI/NOI+/CTSC
- [P4207 [NOI2005] 月下柠檬树](https://www.luogu.com.cn/problem/P4207) · NOI/NOI+/CTSC
- [P7289 「EZEC-5」「KrOI2021」Chasse Neige](https://www.luogu.com.cn/problem/P7289) · NOI/NOI+/CTSC
- [P7292 「EZEC-5」「KrOI2021」Chasse Neige 加强版](https://www.luogu.com.cn/problem/P7292) · NOI/NOI+/CTSC
- [P9405 [POI 2020/2021 R3] 星间通信 / Komunikacja międzyplanetarn](https://www.luogu.com.cn/problem/P9405) · NOI/NOI+/CTSC

### 8 高级搜索与基础专题（125 题）

#### 专题

**模拟退火**（20 题）

- [P3675 小清新提交答案题](https://www.luogu.com.cn/problem/P3675) · 暂无评定
- [P2210 [USACO13OPEN] Haywire B](https://www.luogu.com.cn/problem/P2210) · 普及+/提高−
- [P3475 [POI 2008] POD-Subdivision of Kingdom](https://www.luogu.com.cn/problem/P3475) · 提高
- [P4212 外太空旅行](https://www.luogu.com.cn/problem/P4212) · 提高
- [P14148 错觉](https://www.luogu.com.cn/problem/P14148) · 提高
- [P17321 [ICPC 2018 Nanjing R] Country Meow](https://www.luogu.com.cn/problem/P17321) · 提高
- [P3162 [CQOI2012] 组装](https://www.luogu.com.cn/problem/P3162) · 省选/NOI−
- [P4005 [清华集训 2017] 小 Y 和地铁](https://www.luogu.com.cn/problem/P4005) · 省选/NOI−
- [P4274 [NOI2004] 小H的小屋](https://www.luogu.com.cn/problem/P4274) · 省选/NOI−
- [P4966 基地建设](https://www.luogu.com.cn/problem/P4966) · 省选/NOI−
- [P5974 [CEOI 2006] ANTENNA](https://www.luogu.com.cn/problem/P5974) · 省选/NOI−
- [P7218 [JOISC 2020] 伝説の団子職人](https://www.luogu.com.cn/problem/P7218) · 省选/NOI−
- [P7962 [NOIP2021] 方差](https://www.luogu.com.cn/problem/P7962) · 省选/NOI−
- [P8212 [THUPC 2022 初赛] 喵喵花園](https://www.luogu.com.cn/problem/P8212) · 省选/NOI−
- [P10303 [THUWC 2020] 报告顺序](https://www.luogu.com.cn/problem/P10303) · 省选/NOI−
- [P15511 [CEOI 2015] 又是卡尔文球锦标赛 / Calvinball championship, again](https://www.luogu.com.cn/problem/P15511) · 省选/NOI−
- [P5252 [LnOI2019] 东京夏日相会](https://www.luogu.com.cn/problem/P5252) · NOI/NOI+/CTSC
- [P6849 [THUWC 2017] 大葱的神力](https://www.luogu.com.cn/problem/P6849) · NOI/NOI+/CTSC
- [P8224 [WFOI - 02] I wanna cross the grid（穿越网格）](https://www.luogu.com.cn/problem/P8224) · NOI/NOI+/CTSC
- [P16164 [ICPC 2015 NAIPC] Area of Effect](https://www.luogu.com.cn/problem/P16164) · NOI/NOI+/CTSC

**爬山法**（5 题）

- [P14369 [JOISC 2018] 路网服务 / Road Service](https://www.luogu.com.cn/problem/P14369) · 省选/NOI−
- [P10010 [集训队互测 2023] Grievous Lady](https://www.luogu.com.cn/problem/P10010) · NOI/NOI+/CTSC
- [P13210 [GCJ 2016 Finals] Radioactive Islands](https://www.luogu.com.cn/problem/P13210) · NOI/NOI+/CTSC
- [P2099 [NOI2007] 调兵遣将](https://www.luogu.com.cn/problem/P2099) · NOI/NOI+/CTSC
- [P7558 [JOISC 2021] 曲芸飛行 (Day1)](https://www.luogu.com.cn/problem/P7558) · NOI/NOI+/CTSC

**启发式合并**（20 题）

- [P4940 Portal 2](https://www.luogu.com.cn/problem/P4940) · 普及+/提高−
- [P3605 [USACO17JAN] Promotion Counting P](https://www.luogu.com.cn/problem/P3605) · 提高
- [P8844 [传智杯 #4 初赛] 小卡与落叶](https://www.luogu.com.cn/problem/P8844) · 提高
- [P15295 [ROI 2012 Day 1] virus 病毒与杀毒软件](https://www.luogu.com.cn/problem/P15295) · 提高
- [P6279 [USACO20OPEN] Favorite Colors G](https://www.luogu.com.cn/problem/P6279) · 提高
- [P8907 [USACO22DEC] Making Friends P](https://www.luogu.com.cn/problem/P8907) · 提高
- [P4556 【模板】线段树合并 / [Vani 有约会] 雨天的尾巴](https://www.luogu.com.cn/problem/P4556) · 提高+/省选−
- [P11360 [CEOI 2015] 管道](https://www.luogu.com.cn/problem/P11360) · 提高+/省选−
- [P5578 [PA 2014] Fiolki](https://www.luogu.com.cn/problem/P5578) · 提高+/省选−
- [P11261 [COTS 2018] 直方图 Histogram](https://www.luogu.com.cn/problem/P11261) · 提高+/省选−
- [P6326 Shopping](https://www.luogu.com.cn/problem/P6326) · 省选/NOI−
- [P9655 『GROI-R2』 Beside You](https://www.luogu.com.cn/problem/P9655) · 省选/NOI−
- [P10536 [Opoi 2024] 二十六点](https://www.luogu.com.cn/problem/P10536) · 省选/NOI−
- [P11345 [KTSC 2023 R2] 基地简化](https://www.luogu.com.cn/problem/P11345) · 省选/NOI−
- [P13990 [PO Final 2023] 漏斗 / Hopper](https://www.luogu.com.cn/problem/P13990) · 省选/NOI−
- [P17776 岛村抱月不是罪过](https://www.luogu.com.cn/problem/P17776) · 省选/NOI−
- [P7323 [WC2021] 括号路径](https://www.luogu.com.cn/problem/P7323) · 省选/NOI−
- [P11519 [CCO 2024] Telephone Plans](https://www.luogu.com.cn/problem/P11519) · 省选/NOI−
- [P8276 [USACO22OPEN] Hoof and Brain P](https://www.luogu.com.cn/problem/P8276) · NOI/NOI+/CTSC
- [P11394 [JOI Open 2019] 病毒实验 / Virus Experiment](https://www.luogu.com.cn/problem/P11394) · NOI/NOI+/CTSC

**Manacher 算法**（20 题）

- [P1210 [USACO1.3] 最长的回文 Calf Flac](https://www.luogu.com.cn/problem/P1210) · 普及
- [P9606 [CERC2019] ABB](https://www.luogu.com.cn/problem/P9606) · 普及+/提高−
- [P15696 [2018 KAIST RUN Spring] QueryreuQ](https://www.luogu.com.cn/problem/P15696) · 普及+/提高−
- [P1723 高手过愚人节](https://www.luogu.com.cn/problem/P1723) · 提高
- [P2601 [ZJOI2009] 对称的正方形](https://www.luogu.com.cn/problem/P2601) · 提高
- [P3805 【模板】Manacher](https://www.luogu.com.cn/problem/P3805) · 提高
- [P4324 [JSOI2016] 扭动的回文串](https://www.luogu.com.cn/problem/P4324) · 提高
- [P5446 [THUPC 2018] 绿绿和串串](https://www.luogu.com.cn/problem/P5446) · 提高
- [P11749 「TPOI-1C」Standard Problem.](https://www.luogu.com.cn/problem/P11749) · 提高
- [P12213 [蓝桥杯 2023 国 Python B] 最长回文前后缀](https://www.luogu.com.cn/problem/P12213) · 提高
- [P15561 [CCPC 2025 哈尔滨站] 幻想乡的裁判长](https://www.luogu.com.cn/problem/P15561) · 提高
- [P6216 回文匹配](https://www.luogu.com.cn/problem/P6216) · 提高+/省选−
- [P3279 [SCOI2013] 密码](https://www.luogu.com.cn/problem/P3279) · 省选/NOI−
- [P4199 万径人踪灭](https://www.luogu.com.cn/problem/P4199) · 省选/NOI−
- [P4287 [SHOI2011] 双倍回文](https://www.luogu.com.cn/problem/P4287) · 省选/NOI−
- [P9646 [SNCPC2019] Paper-cutting](https://www.luogu.com.cn/problem/P9646) · 省选/NOI−
- [P12977 泪雨 Namid[A]me](https://www.luogu.com.cn/problem/P12977) · 省选/NOI−
- [P14830 [THUPC 2026 初赛] 回响形态](https://www.luogu.com.cn/problem/P14830) · 省选/NOI−
- [P16693 Tokitsukaze and Palindrome Border](https://www.luogu.com.cn/problem/P16693) · 省选/NOI−
- [P3785 [SDOI2017] 文本校正](https://www.luogu.com.cn/problem/P3785) · NOI/NOI+/CTSC

**最小表示法**（20 题）

- [P3375 【模板】KMP](https://www.luogu.com.cn/problem/P3375) · 普及+/提高−
- [P4391 [BalticOI 2009] Radio Transmission 无线传输](https://www.luogu.com.cn/problem/P4391) · 普及+/提高−
- [P11276 第一首歌](https://www.luogu.com.cn/problem/P11276) · 普及+/提高−
- [P11705 「KTSC 2020 R1」字符串查找](https://www.luogu.com.cn/problem/P11705) · 普及+/提高−
- [P3502 [POI 2010] CHO-Hamsters](https://www.luogu.com.cn/problem/P3502) · 提高
- [P5829 【模板】失配树](https://www.luogu.com.cn/problem/P5829) · 提高
- [P9149 串串题](https://www.luogu.com.cn/problem/P9149) · 提高
- [P11435 [Code+#8 决赛] 报数Ⅱ](https://www.luogu.com.cn/problem/P11435) · 提高
- [P3193 [HNOI2008] GT考试](https://www.luogu.com.cn/problem/P3193) · 提高+/省选−
- [P3426 [POI 2005] SZA-Template](https://www.luogu.com.cn/problem/P3426) · 提高+/省选−
- [P1393 Mivik 的标题](https://www.luogu.com.cn/problem/P1393) · 省选/NOI−
- [P3546 [POI 2012] PRE-Prefixuffix](https://www.luogu.com.cn/problem/P3546) · 省选/NOI−
- [P4696 [CEOI 2011] Matching](https://www.luogu.com.cn/problem/P4696) · 省选/NOI−
- [P9717 [EC Final 2022] Binary String](https://www.luogu.com.cn/problem/P9717) · 省选/NOI−
- [P10796 『SpOI - R1』我看到了，谢谢你们](https://www.luogu.com.cn/problem/P10796) · 省选/NOI−
- [P11291 【MX-S6-T3】「KDOI-11」简单的字符串问题 2](https://www.luogu.com.cn/problem/P11291) · 省选/NOI−
- [P3290 [SCOI2016] 围棋](https://www.luogu.com.cn/problem/P3290) · NOI/NOI+/CTSC
- [P4548 [CTSC2006] 歌唱王国](https://www.luogu.com.cn/problem/P4548) · NOI/NOI+/CTSC
- [P8043 [COCI 2016/2017 #7] KLAVIR](https://www.luogu.com.cn/problem/P8043) · NOI/NOI+/CTSC
- [P9512 [JOI Open 2023] 古代机器 2 / Ancient Machine 2](https://www.luogu.com.cn/problem/P9512) · NOI/NOI+/CTSC

**构造**（20 题）

- [P3742 umi的函数](https://www.luogu.com.cn/problem/P3742) · 入门
- [P1827 [USACO3.4] 美国血统 American Heritage](https://www.luogu.com.cn/problem/P1827) · 普及−
- [B4022 [语言月赛 202408] 蓝色的网易云](https://www.luogu.com.cn/problem/B4022) · 普及−
- [P1112 波浪数](https://www.luogu.com.cn/problem/P1112) · 普及
- [B3675 [语言月赛202210] 军训](https://www.luogu.com.cn/problem/B3675) · 普及
- [B3753 [信息与未来 2019] 堆栈计算机](https://www.luogu.com.cn/problem/B3753) · 普及
- [B4162 [BCSP-X 2024 12 月初中组] 稳定原子](https://www.luogu.com.cn/problem/B4162) · 普及
- [P1268 [ICPC 2002 Kaohsiung R] 树的重量](https://www.luogu.com.cn/problem/P1268) · 普及+/提高−
- [P3557 [POI 2013] GRA-Tower Defense Game](https://www.luogu.com.cn/problem/P3557) · 普及+/提高−
- [P2579 [ZJOI2005] 沼泽鳄鱼](https://www.luogu.com.cn/problem/P2579) · 提高
- [P2893 [USACO08FEB] Making the Grade G](https://www.luogu.com.cn/problem/P2893) · 提高
- [P3677 [CERC2016] 关键的膝盖 Key Knocking](https://www.luogu.com.cn/problem/P3677) · 提高
- [P4035 [JSOI2008] 球形空间产生器](https://www.luogu.com.cn/problem/P4035) · 提高
- [P3553 [POI 2013] INS-Inspector](https://www.luogu.com.cn/problem/P3553) · 省选/NOI−
- [P3599 Koishi Loves Construction](https://www.luogu.com.cn/problem/P3599) · 省选/NOI−
- [P3666 [USACO17OPEN] COWBASIC P](https://www.luogu.com.cn/problem/P3666) · 省选/NOI−
- [P3765 总统选举](https://www.luogu.com.cn/problem/P3765) · 省选/NOI−
- [P4226 [清华集训 2017] 避难所](https://www.luogu.com.cn/problem/P4226) · 省选/NOI−
- [P2337 [SCOI2012] 喵星人的入侵](https://www.luogu.com.cn/problem/P2337) · NOI/NOI+/CTSC
- [P3549 [POI 2013] MUL-Multidrink](https://www.luogu.com.cn/problem/P3549) · NOI/NOI+/CTSC

**打表**（20 题）

- [P1001 A+B Problem](https://www.luogu.com.cn/problem/P1001) · 入门
- [P1089 [NOIP 2004 提高组] 津津的储蓄计划](https://www.luogu.com.cn/problem/P1089) · 入门
- [P1179 [NOIP 2010 普及组] 数字统计](https://www.luogu.com.cn/problem/P1179) · 入门
- [P1320 压缩技术（续集版）](https://www.luogu.com.cn/problem/P1320) · 入门
- [P1420 最长连号](https://www.luogu.com.cn/problem/P1420) · 入门
- [P1003 [NOIP 2011 提高组] 铺地毯](https://www.luogu.com.cn/problem/P1003) · 普及−
- [P1015 [NOIP 1999 普及组] 回文数](https://www.luogu.com.cn/problem/P1015) · 普及−
- [P1067 [NOIP 2009 普及组] 多项式输出](https://www.luogu.com.cn/problem/P1067) · 普及−
- [P1086 [NOIP 2004 普及组] 花生采摘](https://www.luogu.com.cn/problem/P1086) · 普及−
- [P1098 [NOIP 2007 提高组] 字符串的展开](https://www.luogu.com.cn/problem/P1098) · 普及−
- [P1116 车厢重组](https://www.luogu.com.cn/problem/P1116) · 普及−
- [P1178 到天宫做客](https://www.luogu.com.cn/problem/P1178) · 普及−
- [P1276 校门外的树（增强版）](https://www.luogu.com.cn/problem/P1276) · 普及−
- [P1058 [NOIP 2008 普及组] 立体图](https://www.luogu.com.cn/problem/P1058) · 普及
- [P1076 [NOIP 2012 普及组] 寻宝](https://www.luogu.com.cn/problem/P1076) · 普及
- [P1166 打保龄球](https://www.luogu.com.cn/problem/P1166) · 普及
- [P1227 [JSOI2008] 完美的对称](https://www.luogu.com.cn/problem/P1227) · 普及
- [P1367 蚂蚁](https://www.luogu.com.cn/problem/P1367) · 普及
- [P1175 表达式的转换](https://www.luogu.com.cn/problem/P1175) · 普及+/提高−
- [P1054 [NOIP 2005 提高组] 等价表达式](https://www.luogu.com.cn/problem/P1054) · 提高

## 本地预览

纯静态站点，没有任何构建依赖：

```bash
# 方式一：直接双击 index.html
# 方式二：起一个静态服务器（推荐）
python -m http.server 8080
# 首页 http://localhost:8080/
# 专项训练 http://localhost:8080/training/
```

页面结构：

| 路径 | 内容 |
| :-- | :-- |
| `index.html` | 首页：三块入口 + 总进度 |
| `training/` | 专项训练总览（11 个 Part） |
| `training/<code>.html` | 每个 Part 一页，题目 + 打卡 |
| `tools/` | 实用工具（进度导入导出 + 建设中） |
| `exam/` | 真题模拟（占位） |

## 功能

- 首页三入口，Part 独立页面，不再是单页折叠
- 专项训练支持「列表 / 图谱」切换：图谱按 NOI 大纲 79 条细目展开（全屏、可拖拽缩放、带星空背景），点节点看该条的必做题与前置知识
- 每个 Part 内按小题单折叠，支持题号 / 题名搜索（快捷键 `/`）、难度筛选
- 打卡后进度保存在浏览器 localStorage，可在「实用工具」里导出 / 导入
- 浅色 / 深色主题，全站共用；移动端适配
- 数据与页面分离：题目在 `data/problems.js`，页面由 `tools/build.mjs` 生成

## 重新生成数据

```bash
# 1. 编辑 tools/source.json（章 → 节 → 主题 → 题号）
# 2. 重新抓取标题与难度（需要能访问洛谷）
#    tools/fetch-metadata.ps1 会写入 tools/meta.json
# 3. 合并生成 data/problems.js 与 README.md
node tools/build.mjs
```

## 部署到 GitHub Pages

1. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/`（根目录）。
2. 稍等一两分钟，访问 `https://<用户名>.github.io/AKIOI/`。

## 版权

题目内容、标题与难度评级归 [洛谷](https://www.luogu.com.cn/) 及各题作者所有，本仓库只做题单编排与学习进度记录。
