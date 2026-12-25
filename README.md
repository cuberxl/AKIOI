# AKIOI · 洛谷题单

按算法编排的洛谷刷题站，分三块：**专项训练**（9 个 Part、2046 题）、**实用工具**、**真题模拟**。

章节编号与 [Coders-Note](https://cuberxl.github.io/Coders-Note/) 的笔记一一对应（B 基础、P 提高），每个 Part 都能直接跳到对应笔记。

经典题目参考《算法竞赛进阶指南》、AcWing 算法基础课 / 提高课与洛谷《深入浅出》，再按算法重新编排。每一章都从入门铺到省选——「算法基础」不等于简单。

在线访问：[cuberxl.github.io/AKIOI](https://cuberxl.github.io/AKIOI/)

![AKIOI 题单预览](docs/preview.png)

## 章节总览

编号与 [Coders-Note](https://cuberxl.github.io/Coders-Note/) 的笔记章节一一对应（B 为基础、P 为提高），每章末尾可直接跳到对应笔记。

| 编号 | 章 | 题数 | 难度跨度 | 笔记 |
| :-: | :-- | :-: | :-- | :-- |
| **0** | 前置能力 | 96 | 入门 → 省选/NOI− | — |
| **1** | 基础算法 | 227 | 入门 → NOI/NOI+/CTSC | — |
| **2** | 数据结构 | 402 | 入门 → NOI/NOI+/CTSC | — |
| **3** | 搜索与图论 | 542 | 入门 → NOI/NOI+/CTSC | — |
| **4** | 数学知识 | 239 | 普及 → NOI/NOI+/CTSC | — |
| **5** | 动态规划 | 244 | 普及− → NOI/NOI+/CTSC | — |
| **6** | 贪心 | 67 | 普及− → NOI/NOI+/CTSC | — |
| **7** | 计算几何 | 108 | 普及 → NOI/NOI+/CTSC | — |
| **8** | 高级搜索与基础专题 | 121 | 入门 → 省选/NOI− | — |

## 难度分布

| 难度 | 题数 | |
| :-- | :-: | :-- |
| 暂无评定 | 0 |  |
| 入门 | 22 | █ |
| 普及− | 197 | ██████ |
| 普及 | 212 | ██████ |
| 普及+/提高− | 418 | █████████████ |
| 提高 | 473 | ██████████████ |
| 提高+/省选− | 48 | █ |
| 省选/NOI− | 660 | ████████████████████ |
| NOI/NOI+/CTSC | 16 |  |

## 章节明细

### 0 前置能力（96 题）

#### 前置

**编程语言基础、STL、输入输出、调试**（16 题）

- [P1059 [NOIP 2006 普及组] 明明的随机数](https://www.luogu.com.cn/problem/P1059) · 普及−
- [P1102 A-B 数对](https://www.luogu.com.cn/problem/P1102) · 普及−
- [P3613 【深基15.例2】寄包柜](https://www.luogu.com.cn/problem/P3613) · 普及−
- [P3879 [TJOI2010] 阅读理解](https://www.luogu.com.cn/problem/P3879) · 普及−
- [P1190 [NOIP 2010 普及组] 接水问题](https://www.luogu.com.cn/problem/P1190) · 普及−
- [P1184 高手之在一起](https://www.luogu.com.cn/problem/P1184) · 普及−
- [P1571 眼红的 Medusa](https://www.luogu.com.cn/problem/P1571) · 普及−
- [P1918 保龄球](https://www.luogu.com.cn/problem/P1918) · 普及−
- [B2166 查找不重复元素出现的位置](https://www.luogu.com.cn/problem/B2166) · 普及−
- [B2167 查找最后一个出现的位置](https://www.luogu.com.cn/problem/B2167) · 普及−
- [P3184 [USACO16DEC] Counting Haybales S](https://www.luogu.com.cn/problem/P3184) · 普及−
- [B3613 图的存储与出边的排序](https://www.luogu.com.cn/problem/B3613) · 普及−
- [P1168 中位数](https://www.luogu.com.cn/problem/P1168) · 普及
- [P2580 于是他错误的点名开始了](https://www.luogu.com.cn/problem/P2580) · 普及
- [P1379 八数码难题](https://www.luogu.com.cn/problem/P1379) · 普及+/提高−
- [P1725 琪露诺](https://www.luogu.com.cn/problem/P1725) · 普及+/提高−

**时间/空间复杂度分析、数据范围估算**（10 题）

- [P1059 [NOIP 2006 普及组] 明明的随机数](https://www.luogu.com.cn/problem/P1059) · 普及−
- [P1102 A-B 数对](https://www.luogu.com.cn/problem/P1102) · 普及−
- [P1184 高手之在一起](https://www.luogu.com.cn/problem/P1184) · 普及−
- [P1190 [NOIP 2010 普及组] 接水问题](https://www.luogu.com.cn/problem/P1190) · 普及−
- [P1571 眼红的 Medusa](https://www.luogu.com.cn/problem/P1571) · 普及−
- [P1918 保龄球](https://www.luogu.com.cn/problem/P1918) · 普及−
- [B2166 查找不重复元素出现的位置](https://www.luogu.com.cn/problem/B2166) · 普及−
- [B2167 查找最后一个出现的位置](https://www.luogu.com.cn/problem/B2167) · 普及−
- [P3184 [USACO16DEC] Counting Haybales S](https://www.luogu.com.cn/problem/P3184) · 普及−
- [B3613 图的存储与出边的排序](https://www.luogu.com.cn/problem/B3613) · 普及−

**递归与迭代**（22 题）

- [P4924 [1007] 魔法少女小Scarlet](https://www.luogu.com.cn/problem/P4924) · 普及−
- [P1706 全排列问题](https://www.luogu.com.cn/problem/P1706) · 普及−
- [P2089 烤鸡](https://www.luogu.com.cn/problem/P2089) · 普及−
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P1030 [NOIP 2001 普及组] 求先序排列](https://www.luogu.com.cn/problem/P1030) · 普及−
- [P1305 新二叉树](https://www.luogu.com.cn/problem/P1305) · 普及−
- [P2392 kkksc03 考前临时抱佛脚](https://www.luogu.com.cn/problem/P2392) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1059 [NOIP 2006 普及组] 明明的随机数](https://www.luogu.com.cn/problem/P1059) · 普及−
- [P1102 A-B 数对](https://www.luogu.com.cn/problem/P1102) · 普及−
- [P1184 高手之在一起](https://www.luogu.com.cn/problem/P1184) · 普及−
- [P1190 [NOIP 2010 普及组] 接水问题](https://www.luogu.com.cn/problem/P1190) · 普及−
- [P1571 眼红的 Medusa](https://www.luogu.com.cn/problem/P1571) · 普及−
- [P1918 保龄球](https://www.luogu.com.cn/problem/P1918) · 普及−
- [B2166 查找不重复元素出现的位置](https://www.luogu.com.cn/problem/B2166) · 普及−
- [B2167 查找最后一个出现的位置](https://www.luogu.com.cn/problem/B2167) · 普及−
- [P3184 [USACO16DEC] Counting Haybales S](https://www.luogu.com.cn/problem/P3184) · 普及−
- [B3613 图的存储与出边的排序](https://www.luogu.com.cn/problem/B3613) · 普及−
- [P2239 [NOIP 2014 普及组] 螺旋矩阵](https://www.luogu.com.cn/problem/P2239) · 普及
- [P1309 [NOIP 2011 普及组] 瑞士轮](https://www.luogu.com.cn/problem/P1309) · 普及
- [P1259 黑白棋子的移动](https://www.luogu.com.cn/problem/P1259) · 普及
- [P1541 [NOIP 2010 提高组] 乌龟棋](https://www.luogu.com.cn/problem/P1541) · 普及+/提高−

**位运算基础**（13 题）

- [B2034 计算 2 的幂](https://www.luogu.com.cn/problem/B2034) · 入门
- [B3908 [语言月赛 202312] 异或构造题？](https://www.luogu.com.cn/problem/B3908) · 入门
- [B4060 位运算 1](https://www.luogu.com.cn/problem/B4060) · 入门
- [B4261 [GESP202503 三级] 2025](https://www.luogu.com.cn/problem/B4261) · 入门
- [P4702 取石子](https://www.luogu.com.cn/problem/P4702) · 入门
- [P1100 高低位交换](https://www.luogu.com.cn/problem/P1100) · 普及−
- [P1226 【模板】快速幂](https://www.luogu.com.cn/problem/P1226) · 普及−
- [P1469 找筷子](https://www.luogu.com.cn/problem/P1469) · 普及−
- [B3618 寻找团伙](https://www.luogu.com.cn/problem/B3618) · 普及−
- [B3636 文字工作](https://www.luogu.com.cn/problem/B3636) · 普及−
- [P2114 [NOI2014] 起床困难综合症](https://www.luogu.com.cn/problem/P2114) · 普及+/提高−
- [P4310 绝世好题](https://www.luogu.com.cn/problem/P4310) · 普及+/提高−
- [P17091 『lnOI-R1』三十四万一千七百九十九](https://www.luogu.com.cn/problem/P17091) · 省选/NOI−

**数学基础：初等数论、集合、排列组合直觉**（35 题）

- [B4031 [语言月赛 202409] 始终](https://www.luogu.com.cn/problem/B4031) · 入门
- [P1067 [NOIP 2009 普及组] 多项式输出](https://www.luogu.com.cn/problem/P1067) · 普及−
- [P9748 [CSP-J 2023] 小苹果](https://www.luogu.com.cn/problem/P9748) · 普及−
- [P2241 统计方形（数据加强版）](https://www.luogu.com.cn/problem/P2241) · 普及−
- [P1157 组合的输出](https://www.luogu.com.cn/problem/P1157) · 普及−
- [P1014 [NOIP 1999 普及组] Cantor 表](https://www.luogu.com.cn/problem/P1014) · 普及−
- [P1029 [NOIP 2001 普及组] 最大公约数和最小公倍数问题](https://www.luogu.com.cn/problem/P1029) · 普及−
- [P1072 [NOIP 2009 提高组] Hankson 的趣味题](https://www.luogu.com.cn/problem/P1072) · 普及−
- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P2415 集合求和](https://www.luogu.com.cn/problem/P2415) · 普及−
- [P1855 榨取kkksc03](https://www.luogu.com.cn/problem/P1855) · 普及−
- [P1832 A+B Problem（再升级）](https://www.luogu.com.cn/problem/P1832) · 普及−
- [P5514 [MtOI2019] 永夜的报应](https://www.luogu.com.cn/problem/P5514) · 普及−
- [P3383 【模板】线性筛素数](https://www.luogu.com.cn/problem/P3383) · 普及−
- [P1075 [NOIP 2012 普及组] 质因数分解](https://www.luogu.com.cn/problem/P1075) · 普及−
- [B4185 [中山市赛 2024/科大国创杯小学组 2023] 倍数子串/子串](https://www.luogu.com.cn/problem/B4185) · 普及−
- [P1022 [NOIP 2000 普及组] 计算器的改良](https://www.luogu.com.cn/problem/P1022) · 普及
- [P9750 [CSP-J 2023] 一元二次方程](https://www.luogu.com.cn/problem/P9750) · 普及
- [P1023 [NOIP 2000 普及组] 税收与补贴问题](https://www.luogu.com.cn/problem/P1023) · 普及
- [P2758 编辑距离](https://www.luogu.com.cn/problem/P2758) · 普及
- [P2431 正妹吃月饼](https://www.luogu.com.cn/problem/P2431) · 普及
- [P3811 【模板】模意义下的乘法逆元](https://www.luogu.com.cn/problem/P3811) · 普及
- [P4549 【模板】裴蜀定理](https://www.luogu.com.cn/problem/P4549) · 普及
- [P1313 [NOIP 2011 提高组] 计算系数](https://www.luogu.com.cn/problem/P1313) · 普及
- [P1350 车的放置](https://www.luogu.com.cn/problem/P1350) · 普及
- [P1680 奇怪的分组](https://www.luogu.com.cn/problem/P1680) · 普及
- [B3901 [NICA #3] 星空（Easy Version）](https://www.luogu.com.cn/problem/B3901) · 普及
- [P5239 回忆京都](https://www.luogu.com.cn/problem/P5239) · 普及
- [P5520 [yLOI2019] 青原樱](https://www.luogu.com.cn/problem/P5520) · 普及
- [P5691 [NOI2001] 方程的解数](https://www.luogu.com.cn/problem/P5691) · 普及+/提高−
- [P1766 液体滴落](https://www.luogu.com.cn/problem/P1766) · 普及+/提高−
- [P1082 [NOIP 2012 提高组] 同余方程](https://www.luogu.com.cn/problem/P1082) · 普及+/提高−
- [P4071 [SDOI2016] 排列计数](https://www.luogu.com.cn/problem/P4071) · 普及+/提高−
- [P2675 《瞿葩的数字游戏》T3-三角圣地](https://www.luogu.com.cn/problem/P2675) · 提高
- [P3807 【模板】卢卡斯定理 / Lucas 定理](https://www.luogu.com.cn/problem/P3807) · 提高

### 1 基础算法（227 题）

**排序：快排、归并排序、排序应用**（48 题）

- [P1152 欢乐的跳](https://www.luogu.com.cn/problem/P1152) · 入门
- [P7072 [CSP-J 2020] 直播获奖](https://www.luogu.com.cn/problem/P7072) · 普及−
- [P14358 [CSP-J 2025] 座位](https://www.luogu.com.cn/problem/P14358) · 普及−
- [P1088 [NOIP 2004 普及组] 火星人](https://www.luogu.com.cn/problem/P1088) · 普及−
- [P1177 【模板】排序](https://www.luogu.com.cn/problem/P1177) · 普及−
- [P1068 [NOIP 2009 普及组] 分数线划定](https://www.luogu.com.cn/problem/P1068) · 普及−
- [P1093 [NOIP 2007 普及组] 奖学金](https://www.luogu.com.cn/problem/P1093) · 普及−
- [P1104 生日](https://www.luogu.com.cn/problem/P1104) · 普及−
- [P1271 【深基9.例1】选举学生会](https://www.luogu.com.cn/problem/P1271) · 普及−
- [P2676 [USACO07DEC] Bookshelf B](https://www.luogu.com.cn/problem/P2676) · 普及−
- [P1116 车厢重组](https://www.luogu.com.cn/problem/P1116) · 普及−
- [P5143 攀爬者](https://www.luogu.com.cn/problem/P5143) · 普及−
- [P1678 烦恼的高考志愿](https://www.luogu.com.cn/problem/P1678) · 普及−
- [P2234 [HNOI2002] 营业额统计](https://www.luogu.com.cn/problem/P2234) · 普及−
- [P1926 小书童——刷题大军](https://www.luogu.com.cn/problem/P1926) · 普及−
- [P1223 排队接水](https://www.luogu.com.cn/problem/P1223) · 普及−
- [P1803 凌乱的yyy / 线段覆盖](https://www.luogu.com.cn/problem/P1803) · 普及−
- [P1094 [NOIP 2007 普及组] 纪念品分组](https://www.luogu.com.cn/problem/P1094) · 普及−
- [P4995 跳跳！](https://www.luogu.com.cn/problem/P4995) · 普及−
- [P2695 骑士的工作](https://www.luogu.com.cn/problem/P2695) · 普及−
- [P1158 [NOIP 2010 普及组] 导弹拦截](https://www.luogu.com.cn/problem/P1158) · 普及
- [P1056 [NOIP 2008 普及组] 排座椅](https://www.luogu.com.cn/problem/P1056) · 普及
- [P1227 [JSOI2008] 完美的对称](https://www.luogu.com.cn/problem/P1227) · 普及
- [P2434 [SDOI2005] 区间](https://www.luogu.com.cn/problem/P2434) · 普及
- [P3871 [TJOI2010] 中位数](https://www.luogu.com.cn/problem/P3871) · 普及
- [P5682 [CSP-J 2019 江西] 次大值](https://www.luogu.com.cn/problem/P5682) · 普及
- [P7910 [CSP-J 2021] 插入排序](https://www.luogu.com.cn/problem/P7910) · 普及
- [P2370 yyy2015c01 的 U 盘](https://www.luogu.com.cn/problem/P2370) · 普及
- [P2920 [USACO08NOV] Time Management S](https://www.luogu.com.cn/problem/P2920) · 普及
- [P1650 [ICPC 2004 Shanghai R] 田忌赛马](https://www.luogu.com.cn/problem/P1650) · 普及
- [P11232 [CSP-S 2024] 超速检测](https://www.luogu.com.cn/problem/P11232) · 普及+/提高−
- [P1012 [NOIP 1998 提高组] 拼数](https://www.luogu.com.cn/problem/P1012) · 普及+/提高−
- [P4165 [SCOI2007] 组队](https://www.luogu.com.cn/problem/P4165) · 普及+/提高−
- [P1631 序列合并](https://www.luogu.com.cn/problem/P1631) · 普及+/提高−
- [P1417 烹调方案](https://www.luogu.com.cn/problem/P1417) · 普及+/提高−
- [P3985 不开心的金明](https://www.luogu.com.cn/problem/P3985) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1557 Kruscal的加法](https://www.luogu.com.cn/problem/P1557) · 普及+/提高−
- [P1655 小朋友的球](https://www.luogu.com.cn/problem/P1655) · 普及+/提高−
- [P1727 计算π](https://www.luogu.com.cn/problem/P1727) · 普及+/提高−
- [P1729 计算e](https://www.luogu.com.cn/problem/P1729) · 普及+/提高−
- [P1932 A+B  A-B  A*B  A/B A%B Problem](https://www.luogu.com.cn/problem/P1932) · 普及+/提高−
- [P1945 无边的网格](https://www.luogu.com.cn/problem/P1945) · 普及+/提高−
- [P1974 基因聚合](https://www.luogu.com.cn/problem/P1974) · 普及+/提高−
- [P1982 [NOIP 2013 普及组] 小朋友的数字](https://www.luogu.com.cn/problem/P1982) · 普及+/提高−
- [P2123 皇后游戏](https://www.luogu.com.cn/problem/P2123) · 提高
- [P3619 魔法](https://www.luogu.com.cn/problem/P3619) · 提高

**整数二分与浮点二分**（31 题）

- [P2249 【深基13.例1】查找](https://www.luogu.com.cn/problem/P2249) · 普及−
- [P1873 [COCI 2011/2012 #5] EKO / 砍树](https://www.luogu.com.cn/problem/P1873) · 普及−
- [P1258 小车问题](https://www.luogu.com.cn/problem/P1258) · 普及−
- [P1824 [USACO05FEB] 进击的奶牛 Aggressive Cows G](https://www.luogu.com.cn/problem/P1824) · 普及−
- [P1163 银行贷款](https://www.luogu.com.cn/problem/P1163) · 普及−
- [P2678 [NOIP 2015 提高组] 跳石头](https://www.luogu.com.cn/problem/P2678) · 普及
- [P2440 木材加工](https://www.luogu.com.cn/problem/P2440) · 普及
- [P3743 小鸟的设备](https://www.luogu.com.cn/problem/P3743) · 普及
- [P1281 [CERC1998] 书的复制](https://www.luogu.com.cn/problem/P1281) · 普及
- [P1570 KC 喝咖啡](https://www.luogu.com.cn/problem/P1570) · 普及
- [P1577 切绳子](https://www.luogu.com.cn/problem/P1577) · 普及
- [P1843 奶牛晒衣服](https://www.luogu.com.cn/problem/P1843) · 普及
- [P1883 【模板】三分 / 函数 / [ICPC 2010 Chengdu R] Error Curves](https://www.luogu.com.cn/problem/P1883) · 普及
- [P2855 [USACO06DEC] River Hopscotch S](https://www.luogu.com.cn/problem/P2855) · 普及
- [P4058 [Code+#1] 木材](https://www.luogu.com.cn/problem/P4058) · 普及
- [P3853 [TJOI2007] 路标设置](https://www.luogu.com.cn/problem/P3853) · 普及
- [P7075 [CSP-S 2020] 儒略日](https://www.luogu.com.cn/problem/P7075) · 普及+/提高−
- [P4343 [SHOI2015] 自动刷题机](https://www.luogu.com.cn/problem/P4343) · 普及+/提高−
- [P5815 [CQOI2010] 扑克牌](https://www.luogu.com.cn/problem/P5815) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1557 Kruscal的加法](https://www.luogu.com.cn/problem/P1557) · 普及+/提高−
- [P1655 小朋友的球](https://www.luogu.com.cn/problem/P1655) · 普及+/提高−
- [P1727 计算π](https://www.luogu.com.cn/problem/P1727) · 普及+/提高−
- [P1729 计算e](https://www.luogu.com.cn/problem/P1729) · 普及+/提高−
- [P1932 A+B  A-B  A*B  A/B A%B Problem](https://www.luogu.com.cn/problem/P1932) · 普及+/提高−
- [P1945 无边的网格](https://www.luogu.com.cn/problem/P1945) · 普及+/提高−
- [P1974 基因聚合](https://www.luogu.com.cn/problem/P1974) · 普及+/提高−
- [P1982 [NOIP 2013 普及组] 小朋友的数字](https://www.luogu.com.cn/problem/P1982) · 普及+/提高−
- [CF912E Prime Gift](https://www.luogu.com.cn/problem/CF912E) · 省选/NOI−
- [P3517 [POI 2011] WYK-Plot](https://www.luogu.com.cn/problem/P3517) · NOI/NOI+/CTSC

**答案二分**（10 题）

- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1557 Kruscal的加法](https://www.luogu.com.cn/problem/P1557) · 普及+/提高−
- [P1655 小朋友的球](https://www.luogu.com.cn/problem/P1655) · 普及+/提高−
- [P1727 计算π](https://www.luogu.com.cn/problem/P1727) · 普及+/提高−
- [P1729 计算e](https://www.luogu.com.cn/problem/P1729) · 普及+/提高−
- [P1932 A+B  A-B  A*B  A/B A%B Problem](https://www.luogu.com.cn/problem/P1932) · 普及+/提高−
- [P1945 无边的网格](https://www.luogu.com.cn/problem/P1945) · 普及+/提高−
- [P1974 基因聚合](https://www.luogu.com.cn/problem/P1974) · 普及+/提高−
- [P1982 [NOIP 2013 普及组] 小朋友的数字](https://www.luogu.com.cn/problem/P1982) · 普及+/提高−

**高精度加减乘除**（33 题）

- [P1781 宇宙总统](https://www.luogu.com.cn/problem/P1781) · 普及−
- [P1255 数楼梯](https://www.luogu.com.cn/problem/P1255) · 普及−
- [P1601 高精度加法](https://www.luogu.com.cn/problem/P1601) · 普及−
- [P1303 A*B Problem](https://www.luogu.com.cn/problem/P1303) · 普及−
- [P2142 高精度减法](https://www.luogu.com.cn/problem/P2142) · 普及−
- [P1009 [NOIP 1998 普及组] 阶乘之和](https://www.luogu.com.cn/problem/P1009) · 普及−
- [P1480 A/B Problem（高精度除法Ⅰ）](https://www.luogu.com.cn/problem/P1480) · 普及−
- [P1591 阶乘数码](https://www.luogu.com.cn/problem/P1591) · 普及−
- [P4282 [AHOI2008] 计算器](https://www.luogu.com.cn/problem/P4282) · 普及−
- [P1015 [NOIP 1999 普及组] 回文数](https://www.luogu.com.cn/problem/P1015) · 普及−
- [P2005 A/B Problem II](https://www.luogu.com.cn/problem/P2005) · 普及
- [P1249 最大乘积](https://www.luogu.com.cn/problem/P1249) · 普及
- [P1045 [NOIP 2003 普及组] 麦森数](https://www.luogu.com.cn/problem/P1045) · 普及
- [P3182 [HAOI2016] 放棋子](https://www.luogu.com.cn/problem/P3182) · 普及
- [P1096 [NOIP 2007 普及组] Hanoi 双塔问题](https://www.luogu.com.cn/problem/P1096) · 普及
- [P2529 [SHOI2001] 击鼓传花](https://www.luogu.com.cn/problem/P2529) · 普及+/提高−
- [P2557 [AHOI2002] 芝麻开门](https://www.luogu.com.cn/problem/P2557) · 普及+/提高−
- [P1982 [NOIP 2013 普及组] 小朋友的数字](https://www.luogu.com.cn/problem/P1982) · 普及+/提高−
- [P2312 [NOIP 2014 提高组] 解方程](https://www.luogu.com.cn/problem/P2312) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1557 Kruscal的加法](https://www.luogu.com.cn/problem/P1557) · 普及+/提高−
- [P1655 小朋友的球](https://www.luogu.com.cn/problem/P1655) · 普及+/提高−
- [P1727 计算π](https://www.luogu.com.cn/problem/P1727) · 普及+/提高−
- [P1729 计算e](https://www.luogu.com.cn/problem/P1729) · 普及+/提高−
- [P1932 A+B  A-B  A*B  A/B A%B Problem](https://www.luogu.com.cn/problem/P1932) · 普及+/提高−
- [P1945 无边的网格](https://www.luogu.com.cn/problem/P1945) · 普及+/提高−
- [P1974 基因聚合](https://www.luogu.com.cn/problem/P1974) · 普及+/提高−
- [P1050 [NOIP 2005 普及组] 循环](https://www.luogu.com.cn/problem/P1050) · 提高
- [P2152 [SDOI2009] SuperGCD](https://www.luogu.com.cn/problem/P2152) · 提高
- [P2609 [ZJOI2012] 数列](https://www.luogu.com.cn/problem/P2609) · 提高
- [P1080 [NOIP 2012 提高组] 国王游戏](https://www.luogu.com.cn/problem/P1080) · 提高
- [P2293 [HNOI2004] 高精度开根](https://www.luogu.com.cn/problem/P2293) · 省选/NOI−

**前缀和与差分（一维/二维）**（42 题）

- [P1614 爱与愁的心痛](https://www.luogu.com.cn/problem/P1614) · 入门
- [P3717 [AHOI2017初中组] cover](https://www.luogu.com.cn/problem/P3717) · 入门
- [P3397 地毯](https://www.luogu.com.cn/problem/P3397) · 普及−
- [P8218 【深进1.例1】求区间和](https://www.luogu.com.cn/problem/P8218) · 普及−
- [P2367 语文成绩](https://www.luogu.com.cn/problem/P2367) · 普及−
- [P2004 领地选择](https://www.luogu.com.cn/problem/P2004) · 普及−
- [P1077 [NOIP 2012 普及组] 摆花](https://www.luogu.com.cn/problem/P1077) · 普及−
- [P9749 [CSP-J 2023] 公路](https://www.luogu.com.cn/problem/P9749) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1147 连续正整数和](https://www.luogu.com.cn/problem/P1147) · 普及−
- [P1387 最大正方形](https://www.luogu.com.cn/problem/P1387) · 普及−
- [P1569 [USACO11FEB] Generic Cow Protests](https://www.luogu.com.cn/problem/P1569) · 普及−
- [P1204 [USACO1.2] 挤牛奶 Milking Cows](https://www.luogu.com.cn/problem/P1204) · 普及−
- [P1481 魔族密码](https://www.luogu.com.cn/problem/P1481) · 普及−
- [P1627 [CQOI2009] 中位数](https://www.luogu.com.cn/problem/P1627) · 普及
- [P1182 数列分段 Section II](https://www.luogu.com.cn/problem/P1182) · 普及
- [P1083 [NOIP 2012 提高组] 借教室](https://www.luogu.com.cn/problem/P1083) · 普及
- [P1314 [NOIP 2011 提高组] 聪明的质监员](https://www.luogu.com.cn/problem/P1314) · 普及
- [P2390 地标访问](https://www.luogu.com.cn/problem/P2390) · 普及
- [P6473 [NOI Online #2 入门组] 未了](https://www.luogu.com.cn/problem/P6473) · 普及
- [P3406 海底高铁](https://www.luogu.com.cn/problem/P3406) · 普及
- [P2879 [USACO07JAN] Tallest Cow S](https://www.luogu.com.cn/problem/P2879) · 普及
- [P2280 [HNOI2003] 激光炸弹](https://www.luogu.com.cn/problem/P2280) · 普及
- [P1719 最大加权矩形](https://www.luogu.com.cn/problem/P1719) · 普及
- [P2904 [USACO08MAR] River Crossing S](https://www.luogu.com.cn/problem/P2904) · 普及
- [P2513 [HAOI2009] 逆序对数列](https://www.luogu.com.cn/problem/P2513) · 普及
- [P5019 [NOIP 2018 提高组] 铺设道路](https://www.luogu.com.cn/problem/P5019) · 普及
- [P1865 A % B Problem](https://www.luogu.com.cn/problem/P1865) · 普及
- [P2822 [NOIP 2016 提高组] 组合数问题](https://www.luogu.com.cn/problem/P2822) · 普及
- [P2119 [NOIP 2016 普及组] 魔法阵](https://www.luogu.com.cn/problem/P2119) · 普及+/提高−
- [P2671 [NOIP 2015 普及组] 求和](https://www.luogu.com.cn/problem/P2671) · 普及+/提高−
- [P6069 『MdOI R1』Group](https://www.luogu.com.cn/problem/P6069) · 普及+/提高−
- [P2882 [USACO07MAR] Face The Right Way G](https://www.luogu.com.cn/problem/P2882) · 普及+/提高−
- [P3368 【模板】树状数组 2](https://www.luogu.com.cn/problem/P3368) · 普及+/提高−
- [P4552 [Poetize6] IncDec Sequence](https://www.luogu.com.cn/problem/P4552) · 普及+/提高−
- [P2679 [NOIP 2015 提高组] 子串](https://www.luogu.com.cn/problem/P2679) · 普及+/提高−
- [P3017 [USACO11MAR] Brownie Slicing G](https://www.luogu.com.cn/problem/P3017) · 提高
- [P4155 [SCOI2015] 国旗计划](https://www.luogu.com.cn/problem/P4155) · 提高
- [P3694 邦邦的大合唱站队](https://www.luogu.com.cn/problem/P3694) · 提高
- [P10453 七夕祭](https://www.luogu.com.cn/problem/P10453) · 提高
- [P4484 [BJWC2018] 最长上升子序列](https://www.luogu.com.cn/problem/P4484) · 提高+/省选−
- [P14537 [OII 2025] 双色金字塔 / Piramide bicolore](https://www.luogu.com.cn/problem/P14537) · 省选/NOI−

**双指针算法（同向/相向）**（10 题）

- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1557 Kruscal的加法](https://www.luogu.com.cn/problem/P1557) · 普及+/提高−
- [P1655 小朋友的球](https://www.luogu.com.cn/problem/P1655) · 普及+/提高−
- [P1727 计算π](https://www.luogu.com.cn/problem/P1727) · 普及+/提高−
- [P1729 计算e](https://www.luogu.com.cn/problem/P1729) · 普及+/提高−
- [P1932 A+B  A-B  A*B  A/B A%B Problem](https://www.luogu.com.cn/problem/P1932) · 普及+/提高−
- [P1945 无边的网格](https://www.luogu.com.cn/problem/P1945) · 普及+/提高−
- [P1974 基因聚合](https://www.luogu.com.cn/problem/P1974) · 普及+/提高−
- [P1982 [NOIP 2013 普及组] 小朋友的数字](https://www.luogu.com.cn/problem/P1982) · 普及+/提高−

**位运算：lowbit 与状态压缩基础**（10 题）

- [P1468 [IOI 1998 / USACO2.2] 派对灯 Party Lamps](https://www.luogu.com.cn/problem/P1468) · 普及+/提高−
- [P1558 色板游戏](https://www.luogu.com.cn/problem/P1558) · 普及+/提高−
- [P2114 [NOI2014] 起床困难综合症](https://www.luogu.com.cn/problem/P2114) · 普及+/提高−
- [P3917 异或序列](https://www.luogu.com.cn/problem/P3917) · 普及+/提高−
- [P4136 谁能赢呢？](https://www.luogu.com.cn/problem/P4136) · 普及+/提高−
- [P4310 绝世好题](https://www.luogu.com.cn/problem/P4310) · 普及+/提高−
- [P4804 [CCC 2016] 生命中的圆](https://www.luogu.com.cn/problem/P4804) · 普及+/提高−
- [P4932 浏览器](https://www.luogu.com.cn/problem/P4932) · 普及+/提高−
- [P4979 矿洞：坍塌](https://www.luogu.com.cn/problem/P4979) · 普及+/提高−
- [P1074 [NOIP 2009 提高组] 靶形数独](https://www.luogu.com.cn/problem/P1074) · 提高

**离散化**（23 题）

- [P1496 火烧赤壁](https://www.luogu.com.cn/problem/P1496) · 普及−
- [P1904 天际线](https://www.luogu.com.cn/problem/P1904) · 普及−
- [P1774 最接近神的人](https://www.luogu.com.cn/problem/P1774) · 普及
- [P3029 [USACO11NOV] Cow Lineup S](https://www.luogu.com.cn/problem/P3029) · 普及
- [P2804 神秘数字](https://www.luogu.com.cn/problem/P2804) · 普及+/提高−
- [P5937 [CEOI 1999] Parity Game](https://www.luogu.com.cn/problem/P5937) · 普及+/提高−
- [P13825 【模板】线段树 1.5](https://www.luogu.com.cn/problem/P13825) · 普及+/提高−
- [P1052 [NOIP 2005 提高组] 过河](https://www.luogu.com.cn/problem/P1052) · 普及+/提高−
- [P10865 [HBCPC2024] Genshin Impact Startup Forbidden III](https://www.luogu.com.cn/problem/P10865) · 普及+/提高−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1637 三元上升子序列](https://www.luogu.com.cn/problem/P1637) · 普及+/提高−
- [P1884 [USACO12FEB] Overplanting S](https://www.luogu.com.cn/problem/P1884) · 普及+/提高−
- [P1955 [NOI2015] 程序自动分析](https://www.luogu.com.cn/problem/P1955) · 普及+/提高−
- [P2070 [USACO13JAN] 刷墙 Painting the Fence B](https://www.luogu.com.cn/problem/P2070) · 普及+/提高−
- [P2163 [SHOI2007] 园丁的烦恼](https://www.luogu.com.cn/problem/P2163) · 普及+/提高−
- [P2205 [USACO13JAN] 刷墙 Painting the Fence S](https://www.luogu.com.cn/problem/P2205) · 普及+/提高−
- [P2318 [HNOI2005] 虚拟内存](https://www.luogu.com.cn/problem/P2318) · 普及+/提高−
- [P2343 宝石管理系统](https://www.luogu.com.cn/problem/P2343) · 普及+/提高−
- [P4375 [USACO18OPEN] Out of Sorts G](https://www.luogu.com.cn/problem/P4375) · 提高
- [P1966 [NOIP 2013 提高组] 火柴排队](https://www.luogu.com.cn/problem/P1966) · 提高
- [P2127 序列排序](https://www.luogu.com.cn/problem/P2127) · 提高
- [P7562 [JOISC 2021] イベント巡り 2 (Event Hopping 2) (Day4)](https://www.luogu.com.cn/problem/P7562) · 省选/NOI−
- [P4168 [Violet] 蒲公英](https://www.luogu.com.cn/problem/P4168) · 省选/NOI−

**区间合并**（10 题）

- [P11265 【模板】静态区间半群查询](https://www.luogu.com.cn/problem/P11265) · 提高
- [P6240 好吃的题目](https://www.luogu.com.cn/problem/P6240) · 提高+/省选−
- [P7482 不条理狂诗曲](https://www.luogu.com.cn/problem/P7482) · 提高+/省选−
- [P3246 [HNOI2016] 序列](https://www.luogu.com.cn/problem/P3246) · 省选/NOI−
- [P6009 [USACO20JAN] Non-Decreasing Subsequences P](https://www.luogu.com.cn/problem/P6009) · 省选/NOI−
- [P7811 [JRKSJ R2] 你的名字。](https://www.luogu.com.cn/problem/P7811) · 省选/NOI−
- [P11348 [KTSC 2023 R2] 团队建设](https://www.luogu.com.cn/problem/P11348) · 省选/NOI−
- [P11364 [NOIP2024] 树上查询](https://www.luogu.com.cn/problem/P11364) · 省选/NOI−
- [P11406 [RMI 2020] 零和 / Sum Zero](https://www.luogu.com.cn/problem/P11406) · 省选/NOI−
- [P11882 [RMI 2024] 彩虹糖 / Skittlez](https://www.luogu.com.cn/problem/P11882) · 省选/NOI−

**RMQ 区间最值查询**（10 题）

- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1557 Kruscal的加法](https://www.luogu.com.cn/problem/P1557) · 普及+/提高−
- [P1655 小朋友的球](https://www.luogu.com.cn/problem/P1655) · 普及+/提高−
- [P1727 计算π](https://www.luogu.com.cn/problem/P1727) · 普及+/提高−
- [P1729 计算e](https://www.luogu.com.cn/problem/P1729) · 普及+/提高−
- [P1932 A+B  A-B  A*B  A/B A%B Problem](https://www.luogu.com.cn/problem/P1932) · 普及+/提高−
- [P1945 无边的网格](https://www.luogu.com.cn/problem/P1945) · 普及+/提高−
- [P1974 基因聚合](https://www.luogu.com.cn/problem/P1974) · 普及+/提高−
- [P1982 [NOIP 2013 普及组] 小朋友的数字](https://www.luogu.com.cn/problem/P1982) · 普及+/提高−

### 2 数据结构（402 题）

#### 线性结构

**链表与邻接表**（13 题）

- [P1996 约瑟夫问题](https://www.luogu.com.cn/problem/P1996) · 普及−
- [B3630 排队顺序](https://www.luogu.com.cn/problem/B3630) · 普及−
- [B3631 单向链表](https://www.luogu.com.cn/problem/B3631) · 普及−
- [P1106 删数问题](https://www.luogu.com.cn/problem/P1106) · 普及
- [P1160 队列安排](https://www.luogu.com.cn/problem/P1160) · 普及
- [P1878 舞蹈课](https://www.luogu.com.cn/problem/P1878) · 普及
- [P2201 数列编辑器](https://www.luogu.com.cn/problem/P2201) · 普及
- [P2776 [SDOI2007] 小组队列](https://www.luogu.com.cn/problem/P2776) · 普及
- [B4324 【模板】双向链表](https://www.luogu.com.cn/problem/B4324) · 普及
- [B4533 [信息与未来 2026] 旅行计划](https://www.luogu.com.cn/problem/B4533) · 普及
- [P7912 [CSP-J 2021] 小熊的果篮](https://www.luogu.com.cn/problem/P7912) · 普及+/提高−
- [P1792 [国家集训队] 种树](https://www.luogu.com.cn/problem/P1792) · 提高
- [P1484 种树](https://www.luogu.com.cn/problem/P1484) · 提高

**栈与队列**（20 题）

- [P1897 电梯里的尴尬](https://www.luogu.com.cn/problem/P1897) · 入门
- [P5661 [CSP-J 2019] 公交换乘](https://www.luogu.com.cn/problem/P5661) · 普及−
- [P1540 [NOIP 2010 提高组] 机器翻译](https://www.luogu.com.cn/problem/P1540) · 普及−
- [P4715 【深基16.例1】淘汰赛](https://www.luogu.com.cn/problem/P4715) · 普及−
- [P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及−
- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1296 奶牛的耳语](https://www.luogu.com.cn/problem/P1296) · 普及−
- [P1588 [USACO07OPEN] Catch That Cow S](https://www.luogu.com.cn/problem/P1588) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1996 约瑟夫问题](https://www.luogu.com.cn/problem/P1996) · 普及−
- [P2952 [USACO09OPEN] Cow Line S](https://www.luogu.com.cn/problem/P2952) · 普及−
- [P2058 [NOIP 2016 普及组] 海港](https://www.luogu.com.cn/problem/P2058) · 普及
- [P2278 [HNOI2003] 操作系统](https://www.luogu.com.cn/problem/P2278) · 普及
- [P1629 邮递员送信](https://www.luogu.com.cn/problem/P1629) · 普及
- [P4554 小明的游戏](https://www.luogu.com.cn/problem/P4554) · 普及
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P7913 [CSP-S 2021] 廊桥分配](https://www.luogu.com.cn/problem/P7913) · 普及+/提高−
- [P6033 [NOIP 2004 提高组] 合并果子 加强版](https://www.luogu.com.cn/problem/P6033) · 普及+/提高−
- [P3611 [USACO17JAN] Cow Dance Show S](https://www.luogu.com.cn/problem/P3611) · 普及+/提高−
- [P2827 [NOIP 2016 提高组] 蚯蚓](https://www.luogu.com.cn/problem/P2827) · 提高

**单调栈与单调队列**（24 题）

- [P1638 逛画展](https://www.luogu.com.cn/problem/P1638) · 普及
- [P1886 【模板】单调队列 / 滑动窗口](https://www.luogu.com.cn/problem/P1886) · 普及
- [P1440 求m区间内的最小值](https://www.luogu.com.cn/problem/P1440) · 普及
- [P5788 【模板】单调栈](https://www.luogu.com.cn/problem/P5788) · 普及
- [P1901 发射站](https://www.luogu.com.cn/problem/P1901) · 普及
- [P1714 切蛋糕](https://www.luogu.com.cn/problem/P1714) · 普及
- [P7167 [eJOI 2020] Fountain (Day1)](https://www.luogu.com.cn/problem/P7167) · 普及+/提高−
- [P1198 [JSOI2008] 最大数](https://www.luogu.com.cn/problem/P1198) · 普及+/提高−
- [P2216 [HAOI2007] 理想的正方形](https://www.luogu.com.cn/problem/P2216) · 普及+/提高−
- [P2564 [SCOI2009] 生日礼物](https://www.luogu.com.cn/problem/P2564) · 普及+/提高−
- [P4147 玉蟾宫](https://www.luogu.com.cn/problem/P4147) · 普及+/提高−
- [P1776 宝物筛选](https://www.luogu.com.cn/problem/P1776) · 普及+/提高−
- [P3957 [NOIP 2017 普及组] 跳房子](https://www.luogu.com.cn/problem/P3957) · 提高
- [P3509 [POI 2010] ZAB-Frog](https://www.luogu.com.cn/problem/P3509) · 提高
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1782 旅行商的背包](https://www.luogu.com.cn/problem/P1782) · 提高
- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高
- [P1295 [TJOI2011] 书架](https://www.luogu.com.cn/problem/P1295) · 提高
- [P1545 [USACO04DEC] Dividing the Path G](https://www.luogu.com.cn/problem/P1545) · 提高
- [P2219 [HAOI2007] 修筑绿化带](https://www.luogu.com.cn/problem/P2219) · 提高
- [P2254 [NOI2005] 瑰丽华尔兹](https://www.luogu.com.cn/problem/P2254) · 提高
- [P2569 [SCOI2010] 股票交易](https://www.luogu.com.cn/problem/P2569) · 提高
- [P2885 [USACO07NOV] Telephone Wire G](https://www.luogu.com.cn/problem/P2885) · 提高
- [P2950 [USACO09OPEN] Bovine Embroidery G](https://www.luogu.com.cn/problem/P2950) · 提高

**Hash 表**（10 题）

- [P1225 [CEOI 1999] 黑白棋游戏](https://www.luogu.com.cn/problem/P1225) · 普及+/提高−
- [P1333 瑞瑞的木棍](https://www.luogu.com.cn/problem/P1333) · 普及+/提高−
- [P1379 八数码难题](https://www.luogu.com.cn/problem/P1379) · 普及+/提高−
- [P1381 单词背诵](https://www.luogu.com.cn/problem/P1381) · 普及+/提高−
- [P1470 [IOI 1996 / USACO2.3] 最长前缀 Longest Prefix](https://www.luogu.com.cn/problem/P1470) · 普及+/提高−
- [P1688 新单词接龙问题](https://www.luogu.com.cn/problem/P1688) · 普及+/提高−
- [P1872 回文串计数](https://www.luogu.com.cn/problem/P1872) · 普及+/提高−
- [P1949 [NOI2001] 聪明的打字员](https://www.luogu.com.cn/problem/P1949) · 普及+/提高−
- [P1955 [NOI2015] 程序自动分析](https://www.luogu.com.cn/problem/P1955) · 普及+/提高−
- [P2312 [NOIP 2014 提高组] 解方程](https://www.luogu.com.cn/problem/P2312) · 普及+/提高−

#### 字符串结构

**KMP**（15 题）

- [P3375 【模板】KMP](https://www.luogu.com.cn/problem/P3375) · 普及+/提高−
- [P4391 [BalticOI 2009] Radio Transmission 无线传输](https://www.luogu.com.cn/problem/P4391) · 普及+/提高−
- [P2375 [NOI2014] 动物园](https://www.luogu.com.cn/problem/P2375) · 提高
- [P3435 [POI 2006] OKR-Periods of Words](https://www.luogu.com.cn/problem/P3435) · 提高
- [CF25E Test](https://www.luogu.com.cn/problem/CF25E) · 提高
- [P2353 背单词](https://www.luogu.com.cn/problem/P2353) · 提高
- [P3082 [USACO13MAR] Necklace G](https://www.luogu.com.cn/problem/P3082) · 提高
- [P3502 [POI 2010] CHO-Hamsters](https://www.luogu.com.cn/problem/P3502) · 提高
- [P4824 [USACO15FEB] Censoring S](https://www.luogu.com.cn/problem/P4824) · 提高
- [P5256 [JSOI2013] 编程作业](https://www.luogu.com.cn/problem/P5256) · 提高
- [P5829 【模板】失配树](https://www.luogu.com.cn/problem/P5829) · 提高
- [P8112 [Cnoi2021] 符文破译](https://www.luogu.com.cn/problem/P8112) · 提高
- [P8142 [ICPC 2020 WF] Which Planet is This?!](https://www.luogu.com.cn/problem/P8142) · 提高
- [P6216 回文匹配](https://www.luogu.com.cn/problem/P6216) · 提高+/省选−
- [P3546 [POI 2012] PRE-Prefixuffix](https://www.luogu.com.cn/problem/P3546) · 省选/NOI−

**Trie**（16 题）

- [P1481 魔族密码](https://www.luogu.com.cn/problem/P1481) · 普及−
- [P5149 会议座位](https://www.luogu.com.cn/problem/P5149) · 普及
- [P8306 【模板】字典树 / Trie](https://www.luogu.com.cn/problem/P8306) · 普及
- [P2922 [USACO08DEC] Secret Message G](https://www.luogu.com.cn/problem/P2922) · 普及+/提高−
- [P6824 「EZEC-4」可乐](https://www.luogu.com.cn/problem/P6824) · 普及+/提高−
- [P4551 最长异或路径](https://www.luogu.com.cn/problem/P4551) · 普及+/提高−
- [P1333 瑞瑞的木棍](https://www.luogu.com.cn/problem/P1333) · 普及+/提高−
- [P1666 前缀单词](https://www.luogu.com.cn/problem/P1666) · 提高
- [P3065 [USACO12DEC] First! G](https://www.luogu.com.cn/problem/P3065) · 提高
- [P4407 [JSOI2009] 电子字典](https://www.luogu.com.cn/problem/P4407) · 提高
- [P4471 [BJWC2018] 词韵](https://www.luogu.com.cn/problem/P4471) · 提高
- [P4683 [IOI 2008] Type Printer](https://www.luogu.com.cn/problem/P4683) · 提高
- [P5629 【AFOI-19】区间与除法](https://www.luogu.com.cn/problem/P5629) · 提高
- [P6088 [JSOI2015] 字符串树](https://www.luogu.com.cn/problem/P6088) · 提高
- [P6286 [COCI 2016/2017 #1] Cezar](https://www.luogu.com.cn/problem/P6286) · 提高
- [P6587 超超的序列 加强](https://www.luogu.com.cn/problem/P6587) · 提高

**AC 自动机**（13 题）

- [P1470 [IOI 1996 / USACO2.3] 最长前缀 Longest Prefix](https://www.luogu.com.cn/problem/P1470) · 普及+/提高−
- [P3808 AC 自动机（简单版）](https://www.luogu.com.cn/problem/P3808) · 提高+/省选−
- [P2444 [POI 2000 R1] 病毒](https://www.luogu.com.cn/problem/P2444) · 提高+/省选−
- [P4045 [JSOI2009] 密码](https://www.luogu.com.cn/problem/P4045) · 省选/NOI−
- [P2336 [SCOI2012] 喵星球上的点名](https://www.luogu.com.cn/problem/P2336) · 省选/NOI−
- [P2414 [NOI2011] 阿狸的打字机](https://www.luogu.com.cn/problem/P2414) · 省选/NOI−
- [P2603 [ZJOI2008] 无序运动](https://www.luogu.com.cn/problem/P2603) · 省选/NOI−
- [P3715 [BJOI2017] 魔法咒语](https://www.luogu.com.cn/problem/P3715) · 省选/NOI−
- [P3883 [JLOI2008] 棋局定式](https://www.luogu.com.cn/problem/P3883) · 省选/NOI−
- [P4569 [BJWC2011] 禁忌](https://www.luogu.com.cn/problem/P4569) · 省选/NOI−
- [P4600 [HEOI2012] 旅行问题](https://www.luogu.com.cn/problem/P4600) · 省选/NOI−
- [P5319 [BJOI2019] 奥术神杖](https://www.luogu.com.cn/problem/P5319) · 省选/NOI−
- [P5840 [COCI 2014/2015 #5] Divljak](https://www.luogu.com.cn/problem/P5840) · 省选/NOI−

**后缀数组**（11 题）

- [P3809 【模板】后缀排序（SA）](https://www.luogu.com.cn/problem/P3809) · 提高+/省选−
- [P1117 [NOI2016] 优秀的拆分](https://www.luogu.com.cn/problem/P1117) · 省选/NOI−
- [P2178 [NOI2015] 品酒大会](https://www.luogu.com.cn/problem/P2178) · 省选/NOI−
- [P2336 [SCOI2012] 喵星球上的点名](https://www.luogu.com.cn/problem/P2336) · 省选/NOI−
- [P2463 [SDOI2008] Sandy 的卡片](https://www.luogu.com.cn/problem/P2463) · 省选/NOI−
- [P3002 [USACO10DEC] Threatening Letter G](https://www.luogu.com.cn/problem/P3002) · 省选/NOI−
- [P3181 [HAOI2016] 找相同字符](https://www.luogu.com.cn/problem/P3181) · 省选/NOI−
- [P3649 [APIO2014] 回文串](https://www.luogu.com.cn/problem/P3649) · 省选/NOI−
- [P3804 【模板】后缀自动机（SAM）](https://www.luogu.com.cn/problem/P3804) · 省选/NOI−
- [P3975 [TJOI2015] 弦论](https://www.luogu.com.cn/problem/P3975) · 省选/NOI−
- [P4070 [SDOI2016] 生成魔咒](https://www.luogu.com.cn/problem/P4070) · 省选/NOI−

**后缀自动机**（10 题）

- [P2336 [SCOI2012] 喵星球上的点名](https://www.luogu.com.cn/problem/P2336) · 省选/NOI−
- [P2463 [SDOI2008] Sandy 的卡片](https://www.luogu.com.cn/problem/P2463) · 省选/NOI−
- [P3002 [USACO10DEC] Threatening Letter G](https://www.luogu.com.cn/problem/P3002) · 省选/NOI−
- [P3181 [HAOI2016] 找相同字符](https://www.luogu.com.cn/problem/P3181) · 省选/NOI−
- [P3346 [ZJOI2015] 诸神眷顾的幻想乡](https://www.luogu.com.cn/problem/P3346) · 省选/NOI−
- [P3649 [APIO2014] 回文串](https://www.luogu.com.cn/problem/P3649) · 省选/NOI−
- [P3804 【模板】后缀自动机（SAM）](https://www.luogu.com.cn/problem/P3804) · 省选/NOI−
- [P3975 [TJOI2015] 弦论](https://www.luogu.com.cn/problem/P3975) · 省选/NOI−
- [P4070 [SDOI2016] 生成魔咒](https://www.luogu.com.cn/problem/P4070) · 省选/NOI−
- [P4081 [USACO17DEC] Standing Out from the Herd P](https://www.luogu.com.cn/problem/P4081) · 省选/NOI−

#### 集合与优先结构

**并查集（基础）**（21 题）

- [P1536 村村通](https://www.luogu.com.cn/problem/P1536) · 普及−
- [P2097 资料分发 1](https://www.luogu.com.cn/problem/P2097) · 普及−
- [P3367 【模板】并查集](https://www.luogu.com.cn/problem/P3367) · 普及
- [P1551 亲戚](https://www.luogu.com.cn/problem/P1551) · 普及
- [P1455 搭配购买](https://www.luogu.com.cn/problem/P1455) · 普及
- [P2170 选学霸](https://www.luogu.com.cn/problem/P2170) · 普及
- [P1111 修复公路](https://www.luogu.com.cn/problem/P1111) · 普及
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P1195 口袋的天空](https://www.luogu.com.cn/problem/P1195) · 普及
- [P1230 智力大冲浪](https://www.luogu.com.cn/problem/P1230) · 普及
- [P1289 磁盘碎片整理](https://www.luogu.com.cn/problem/P1289) · 普及
- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P1396 营救](https://www.luogu.com.cn/problem/P1396) · 普及
- [P7073 [CSP-J 2020] 表达式](https://www.luogu.com.cn/problem/P7073) · 普及+/提高−
- [P2498 [SDOI2012] 拯救小云公主](https://www.luogu.com.cn/problem/P2498) · 普及+/提高−
- [P2024 [NOI2001] 食物链](https://www.luogu.com.cn/problem/P2024) · 普及+/提高−
- [P1197 [JSOI2008] 星球大战](https://www.luogu.com.cn/problem/P1197) · 普及+/提高−
- [P1196 [NOI2002] 银河英雄传说](https://www.luogu.com.cn/problem/P1196) · 普及+/提高−
- [P5092 [USACO04OPEN] Cube Stacking](https://www.luogu.com.cn/problem/P5092) · 普及+/提高−
- [P6155 修改](https://www.luogu.com.cn/problem/P6155) · 普及+/提高−
- [P4997 不围棋](https://www.luogu.com.cn/problem/P4997) · 省选/NOI−

**并查集（扩展/带权）**（10 题）

- [P1127 词链](https://www.luogu.com.cn/problem/P1127) · 普及+/提高−
- [P1196 [NOI2002] 银河英雄传说](https://www.luogu.com.cn/problem/P1196) · 普及+/提高−
- [P1197 [JSOI2008] 星球大战](https://www.luogu.com.cn/problem/P1197) · 普及+/提高−
- [P1198 [JSOI2008] 最大数](https://www.luogu.com.cn/problem/P1198) · 普及+/提高−
- [P1333 瑞瑞的木棍](https://www.luogu.com.cn/problem/P1333) · 普及+/提高−
- [P1524 十字绣](https://www.luogu.com.cn/problem/P1524) · 提高
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高
- [P1967 [NOIP 2013 提高组] 货车运输](https://www.luogu.com.cn/problem/P1967) · 提高
- [P2127 序列排序](https://www.luogu.com.cn/problem/P2127) · 提高
- [P2266 爱的供养](https://www.luogu.com.cn/problem/P2266) · 提高

**堆（基础）**（10 题）

- [P7337 『MdOI R4』Fun](https://www.luogu.com.cn/problem/P7337) · 入门
- [P7869 「Wdoi-4」使用三个系统程度的能力](https://www.luogu.com.cn/problem/P7869) · 入门
- [P8813 [CSP-J 2022] 乘方](https://www.luogu.com.cn/problem/P8813) · 入门
- [P9022 [CCC 2021 J3] Secret Instructions](https://www.luogu.com.cn/problem/P9022) · 入门
- [P7714 「EZEC-10」排列排序](https://www.luogu.com.cn/problem/P7714) · 普及−
- [P9023 [CCC 2021 J5/S2] Modern Art](https://www.luogu.com.cn/problem/P9023) · 普及−
- [P1975 [国家集训队] 排队](https://www.luogu.com.cn/problem/P1975) · 普及
- [P10086 [ROIR 2022] 口算比赛 (Day 1)](https://www.luogu.com.cn/problem/P10086) · 普及
- [P17289 [Algo Beat Contest 013 & MSOI R2] 有故事](https://www.luogu.com.cn/problem/P17289) · 普及
- [P6577 【模板】二分图最大权完美匹配](https://www.luogu.com.cn/problem/P6577) · 省选/NOI−

**堆（扩展应用）**（10 题）

- [P1536 村村通](https://www.luogu.com.cn/problem/P1536) · 普及−
- [P2097 资料分发 1](https://www.luogu.com.cn/problem/P2097) · 普及−
- [P1111 修复公路](https://www.luogu.com.cn/problem/P1111) · 普及
- [P1141 01迷宫](https://www.luogu.com.cn/problem/P1141) · 普及
- [P1195 口袋的天空](https://www.luogu.com.cn/problem/P1195) · 普及
- [P1230 智力大冲浪](https://www.luogu.com.cn/problem/P1230) · 普及
- [P1289 磁盘碎片整理](https://www.luogu.com.cn/problem/P1289) · 普及
- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P1396 营救](https://www.luogu.com.cn/problem/P1396) · 普及
- [P1455 搭配购买](https://www.luogu.com.cn/problem/P1455) · 普及

#### 树形与区间结构

**树状数组**（17 题）

- [P1816 忠诚](https://www.luogu.com.cn/problem/P1816) · 普及
- [P2880 [USACO07JAN] Balanced Lineup G](https://www.luogu.com.cn/problem/P2880) · 普及
- [P3374 【模板】树状数组 1](https://www.luogu.com.cn/problem/P3374) · 普及+/提高−
- [P1439 两个排列的最长公共子序列](https://www.luogu.com.cn/problem/P1439) · 普及+/提高−
- [P1868 饥饿的奶牛](https://www.luogu.com.cn/problem/P1868) · 普及+/提高−
- [P6186 [NOI Online #1 提高组] 冒泡排序](https://www.luogu.com.cn/problem/P6186) · 提高
- [P2672 [NOIP 2015 普及组] 推销员](https://www.luogu.com.cn/problem/P2672) · 提高
- [P1486 [NOI2004] 郁闷的出纳员](https://www.luogu.com.cn/problem/P1486) · 提高
- [P1533 可怜的狗狗](https://www.luogu.com.cn/problem/P1533) · 提高
- [P1728 [PA 2014] Parking](https://www.luogu.com.cn/problem/P1728) · 提高
- [P1966 [NOIP 2013 提高组] 火柴排队](https://www.luogu.com.cn/problem/P1966) · 提高
- [P1972 [SDOI2009] HH 的项链](https://www.luogu.com.cn/problem/P1972) · 提高
- [P2122 还教室](https://www.luogu.com.cn/problem/P2122) · 提高
- [P2263 命运的彼方](https://www.luogu.com.cn/problem/P2263) · 提高
- [P2448 无尽的生命](https://www.luogu.com.cn/problem/P2448) · 提高
- [P2667 [TJOI2012] 防御](https://www.luogu.com.cn/problem/P2667) · 提高
- [P2048 [NOI2010] 超级钢琴](https://www.luogu.com.cn/problem/P2048) · 省选/NOI−

**线段树（一维）**（17 题）

- [P3372 【模板】线段树 1](https://www.luogu.com.cn/problem/P3372) · 普及+/提高−
- [P3373 【模板】线段树 2](https://www.luogu.com.cn/problem/P3373) · 普及+/提高−
- [P2023 [AHOI2009] 维护序列](https://www.luogu.com.cn/problem/P2023) · 普及+/提高−
- [P2574 XOR 的艺术](https://www.luogu.com.cn/problem/P2574) · 普及+/提高−
- [P2572 [SCOI2010] 序列操作](https://www.luogu.com.cn/problem/P2572) · 提高
- [P2894 [USACO08FEB] Hotel G](https://www.luogu.com.cn/problem/P2894) · 提高
- [P5889 跳树](https://www.luogu.com.cn/problem/P5889) · 提高
- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1295 [TJOI2011] 书架](https://www.luogu.com.cn/problem/P1295) · 提高
- [P1382 楼房](https://www.luogu.com.cn/problem/P1382) · 提高
- [P1442 铁球落地](https://www.luogu.com.cn/problem/P1442) · 提高
- [P1471 方差](https://www.luogu.com.cn/problem/P1471) · 提高
- [P1486 [NOI2004] 郁闷的出纳员](https://www.luogu.com.cn/problem/P1486) · 提高
- [P1502 窗口的星星](https://www.luogu.com.cn/problem/P1502) · 提高
- [P1533 可怜的狗狗](https://www.luogu.com.cn/problem/P1533) · 提高
- [P1545 [USACO04DEC] Dividing the Path G](https://www.luogu.com.cn/problem/P1545) · 提高
- [P1607 [USACO09FEB] Fair Shuttle G](https://www.luogu.com.cn/problem/P1607) · 提高

**线段树（二维）**（10 题）

- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1295 [TJOI2011] 书架](https://www.luogu.com.cn/problem/P1295) · 提高
- [P1382 楼房](https://www.luogu.com.cn/problem/P1382) · 提高
- [P1399 [NOI2013] 快餐店](https://www.luogu.com.cn/problem/P1399) · 提高+/省选−
- [P1505 [国家集训队] 旅游](https://www.luogu.com.cn/problem/P1505) · 提高+/省选−
- [P1552 [APIO2012] 派遣](https://www.luogu.com.cn/problem/P1552) · 提高+/省选−
- [P1084 [NOIP 2012 提高组] 疫情控制](https://www.luogu.com.cn/problem/P1084) · 省选/NOI−
- [P1600 [NOIP 2016 提高组] 天天爱跑步](https://www.luogu.com.cn/problem/P1600) · 省选/NOI−
- [P1848 [USACO12OPEN] Bookshelf G](https://www.luogu.com.cn/problem/P1848) · 省选/NOI−
- [P2056 [ZJOI2007] 捉迷藏](https://www.luogu.com.cn/problem/P2056) · 省选/NOI−

**可持久化数据结构**（12 题）

- [P3919 【模板】可持久化线段树 1（可持久化数组）](https://www.luogu.com.cn/problem/P3919) · 提高+/省选−
- [P4768 [NOI2018] 归程](https://www.luogu.com.cn/problem/P4768) · 提高+/省选−
- [P5283 [十二省联考 2019] 异或粽子](https://www.luogu.com.cn/problem/P5283) · 省选/NOI−
- [P4735 最大异或和](https://www.luogu.com.cn/problem/P4735) · 省选/NOI−
- [P3835 【模板】可持久化平衡树](https://www.luogu.com.cn/problem/P3835) · 省选/NOI−
- [P4098 [HEOI2013] ALO](https://www.luogu.com.cn/problem/P4098) · 省选/NOI−
- [P4319 变化的道路](https://www.luogu.com.cn/problem/P4319) · 省选/NOI−
- [P4592 [TJOI2018] 异或](https://www.luogu.com.cn/problem/P4592) · 省选/NOI−
- [P4602 [CTSC2018] 混合果汁](https://www.luogu.com.cn/problem/P4602) · 省选/NOI−
- [P5055 【模板】可持久化文艺平衡树](https://www.luogu.com.cn/problem/P5055) · 省选/NOI−
- [P5346 【XR-1】柯南家族](https://www.luogu.com.cn/problem/P5346) · 省选/NOI−
- [P5350 序列](https://www.luogu.com.cn/problem/P5350) · 省选/NOI−

**平衡树（Treap / Splay）**（17 题）

- [P5763 [NOI1999] 内存分配](https://www.luogu.com.cn/problem/P5763) · 普及+/提高−
- [P5076 【深基16.例7】普通二叉树（简化版）](https://www.luogu.com.cn/problem/P5076) · 普及+/提高−
- [P1503 鬼子进村](https://www.luogu.com.cn/problem/P1503) · 普及+/提高−
- [P1486 [NOI2004] 郁闷的出纳员](https://www.luogu.com.cn/problem/P1486) · 提高
- [P3369 【模板】普通平衡树](https://www.luogu.com.cn/problem/P3369) · 提高+/省选−
- [P3391 【模板】文艺平衡树](https://www.luogu.com.cn/problem/P3391) · 提高+/省选−
- [P13981 数列分块入门 6](https://www.luogu.com.cn/problem/P13981) · 提高+/省选−
- [P1848 [USACO12OPEN] Bookshelf G](https://www.luogu.com.cn/problem/P1848) · 省选/NOI−
- [P2042 [NOI2005] 维护数列](https://www.luogu.com.cn/problem/P2042) · 省选/NOI−
- [P2087 GTY的人类基因组计划2](https://www.luogu.com.cn/problem/P2087) · 省选/NOI−
- [P2147 [SDOI2008] 洞穴勘测](https://www.luogu.com.cn/problem/P2147) · 省选/NOI−
- [P2166 Gty的超级妹子树【数据疑似有误】](https://www.luogu.com.cn/problem/P2166) · 省选/NOI−
- [P2173 [ZJOI2012] 网络](https://www.luogu.com.cn/problem/P2173) · 省选/NOI−
- [P2521 [HAOI2011] 防线修建](https://www.luogu.com.cn/problem/P2521) · 省选/NOI−
- [P2611 [ZJOI2012] 小蓝的好友](https://www.luogu.com.cn/problem/P2611) · 省选/NOI−
- [P2710 数列](https://www.luogu.com.cn/problem/P2710) · 省选/NOI−
- [P2906 [USACO08OPEN] Cow Neighborhoods G](https://www.luogu.com.cn/problem/P2906) · 省选/NOI−

**树套树**（10 题）

- [P4592 [TJOI2018] 异或](https://www.luogu.com.cn/problem/P4592) · 省选/NOI−
- [P3242 [HNOI2015] 接水果](https://www.luogu.com.cn/problem/P3242) · 省选/NOI−
- [P3248 [HNOI2016] 树](https://www.luogu.com.cn/problem/P3248) · 省选/NOI−
- [P3578 [POI 2014] LAM-Solar lamps](https://www.luogu.com.cn/problem/P3578) · 省选/NOI−
- [P3759 [TJOI2017] 不勤劳的图书管理员](https://www.luogu.com.cn/problem/P3759) · 省选/NOI−
- [P4088 [USACO18FEB] Slingshot P](https://www.luogu.com.cn/problem/P4088) · 省选/NOI−
- [P4093 [HEOI2016/TJOI2016] 序列](https://www.luogu.com.cn/problem/P4093) · 省选/NOI−
- [P4175 [CTSC2008] 网络管理](https://www.luogu.com.cn/problem/P4175) · 省选/NOI−
- [P4587 [FJOI2016] 神秘数](https://www.luogu.com.cn/problem/P4587) · 省选/NOI−
- [P4690 [Ynoi Easy Round 2016] 镜中的昆虫](https://www.luogu.com.cn/problem/P4690) · 省选/NOI−

**树链剖分**（20 题）

- [P3128 [USACO15DEC] Max Flow P](https://www.luogu.com.cn/problem/P3128) · 普及+/提高−
- [P3258 [JLOI2014] 松鼠的新家](https://www.luogu.com.cn/problem/P3258) · 普及+/提高−
- [P4281 [AHOI2008] 紧急集合 / 聚会](https://www.luogu.com.cn/problem/P4281) · 普及+/提高−
- [P4427 [BJOI2018] 求和](https://www.luogu.com.cn/problem/P4427) · 普及+/提高−
- [P2680 [NOIP 2015 提高组] 运输计划](https://www.luogu.com.cn/problem/P2680) · 提高
- [P1967 [NOIP 2013 提高组] 货车运输](https://www.luogu.com.cn/problem/P1967) · 提高
- [P8025 [ONTAK2015] Związek Harcerstwa Bajtockiego](https://www.luogu.com.cn/problem/P8025) · 提高
- [P3384 【模板】重链剖分 / 树链剖分](https://www.luogu.com.cn/problem/P3384) · 提高+/省选−
- [P3178 [HAOI2015] 树上操作](https://www.luogu.com.cn/problem/P3178) · 提高+/省选−
- [P4180 [BJWC2010] 严格次小生成树](https://www.luogu.com.cn/problem/P4180) · 提高+/省选−
- [P1084 [NOIP 2012 提高组] 疫情控制](https://www.luogu.com.cn/problem/P1084) · 省选/NOI−
- [P1600 [NOIP 2016 提高组] 天天爱跑步](https://www.luogu.com.cn/problem/P1600) · 省选/NOI−
- [P2056 [ZJOI2007] 捉迷藏](https://www.luogu.com.cn/problem/P2056) · 省选/NOI−
- [P2542 [AHOI2005] 航线规划](https://www.luogu.com.cn/problem/P2542) · 省选/NOI−
- [P3006 [USACO11JAN] Bottleneck G](https://www.luogu.com.cn/problem/P3006) · 省选/NOI−
- [P3241 [HNOI2015] 开店](https://www.luogu.com.cn/problem/P3241) · 省选/NOI−
- [P3250 [HNOI2016] 网络](https://www.luogu.com.cn/problem/P3250) · 省选/NOI−
- [P3345 [ZJOI2015] 幻想乡战略游戏](https://www.luogu.com.cn/problem/P3345) · 省选/NOI−
- [P3603 雪辉](https://www.luogu.com.cn/problem/P3603) · 省选/NOI−
- [P3690 【模板】动态树（LCT）](https://www.luogu.com.cn/problem/P3690) · 省选/NOI−

**动态树**（11 题）

- [P2590 [ZJOI2008] 树的统计](https://www.luogu.com.cn/problem/P2590) · 提高+/省选−
- [P1501 [国家集训队] Tree II](https://www.luogu.com.cn/problem/P1501) · 省选/NOI−
- [P1600 [NOIP 2016 提高组] 天天爱跑步](https://www.luogu.com.cn/problem/P1600) · 省选/NOI−
- [P2147 [SDOI2008] 洞穴勘测](https://www.luogu.com.cn/problem/P2147) · 省选/NOI−
- [P2173 [ZJOI2012] 网络](https://www.luogu.com.cn/problem/P2173) · 省选/NOI−
- [P2387 [NOI2014] 魔法森林](https://www.luogu.com.cn/problem/P2387) · 省选/NOI−
- [P2542 [AHOI2005] 航线规划](https://www.luogu.com.cn/problem/P2542) · 省选/NOI−
- [P3206 [HNOI2010] 城市建设](https://www.luogu.com.cn/problem/P3206) · 省选/NOI−
- [P3241 [HNOI2015] 开店](https://www.luogu.com.cn/problem/P3241) · 省选/NOI−
- [P3637 方程组](https://www.luogu.com.cn/problem/P3637) · 省选/NOI−
- [P3690 【模板】动态树（LCT）](https://www.luogu.com.cn/problem/P3690) · 省选/NOI−

**左偏树**（10 题）

- [P1486 [NOI2004] 郁闷的出纳员](https://www.luogu.com.cn/problem/P1486) · 提高
- [P1533 可怜的狗狗](https://www.luogu.com.cn/problem/P1533) · 提高
- [P1728 [PA 2014] Parking](https://www.luogu.com.cn/problem/P1728) · 提高
- [P1966 [NOIP 2013 提高组] 火柴排队](https://www.luogu.com.cn/problem/P1966) · 提高
- [P1972 [SDOI2009] HH 的项链](https://www.luogu.com.cn/problem/P1972) · 提高
- [P2122 还教室](https://www.luogu.com.cn/problem/P2122) · 提高
- [P2263 命运的彼方](https://www.luogu.com.cn/problem/P2263) · 提高
- [P2448 无尽的生命](https://www.luogu.com.cn/problem/P2448) · 提高
- [P2667 [TJOI2012] 防御](https://www.luogu.com.cn/problem/P2667) · 提高
- [P2672 [NOIP 2015 普及组] 推销员](https://www.luogu.com.cn/problem/P2672) · 提高

**点分治与点分树**（17 题）

- [P1923 【深基9.例4】求第 k 小的数](https://www.luogu.com.cn/problem/P1923) · 普及−
- [P1024 [NOIP 2001 提高组] 一元三次方程求解](https://www.luogu.com.cn/problem/P1024) · 普及−
- [P1010 [NOIP 1998 普及组] 幂次方](https://www.luogu.com.cn/problem/P1010) · 普及−
- [P1228 地毯填补问题](https://www.luogu.com.cn/problem/P1228) · 普及
- [P4141 消失之物](https://www.luogu.com.cn/problem/P4141) · 普及
- [P8815 [CSP-J 2022] 逻辑表达式](https://www.luogu.com.cn/problem/P8815) · 普及+/提高−
- [P3806 【模板】点分治](https://www.luogu.com.cn/problem/P3806) · 提高+/省选−
- [P2056 [ZJOI2007] 捉迷藏](https://www.luogu.com.cn/problem/P2056) · 省选/NOI−
- [P2664 树上游戏](https://www.luogu.com.cn/problem/P2664) · 省选/NOI−
- [P2993 [FJOI2014] 最短路径树问题](https://www.luogu.com.cn/problem/P2993) · 省选/NOI−
- [P3060 [USACO12NOV] Balanced Trees G](https://www.luogu.com.cn/problem/P3060) · 省选/NOI−
- [P3085 [USACO13OPEN] Yin and Yang G](https://www.luogu.com.cn/problem/P3085) · 省选/NOI−
- [P3241 [HNOI2015] 开店](https://www.luogu.com.cn/problem/P3241) · 省选/NOI−
- [P3292 [SCOI2016] 幸运数字](https://www.luogu.com.cn/problem/P3292) · 省选/NOI−
- [P3345 [ZJOI2015] 幻想乡战略游戏](https://www.luogu.com.cn/problem/P3345) · 省选/NOI−
- [P3714 [BJOI2017] 树的难题](https://www.luogu.com.cn/problem/P3714) · 省选/NOI−
- [P3727 曼哈顿计划E](https://www.luogu.com.cn/problem/P3727) · 省选/NOI−

#### 分块与离线

**分块、块状链表**（28 题）

- [P13976 数列分块入门 1](https://www.luogu.com.cn/problem/P13976) · 普及
- [P13979 数列分块入门 4](https://www.luogu.com.cn/problem/P13979) · 普及
- [P1840 Color the Axis](https://www.luogu.com.cn/problem/P1840) · 普及
- [P1890 gcd 区间](https://www.luogu.com.cn/problem/P1890) · 普及
- [P2442 分数统计](https://www.luogu.com.cn/problem/P2442) · 普及
- [P1438 无聊的数列](https://www.luogu.com.cn/problem/P1438) · 普及+/提高−
- [P13982 数列分块入门 7](https://www.luogu.com.cn/problem/P13982) · 普及+/提高−
- [P13983 数列分块入门 8](https://www.luogu.com.cn/problem/P13983) · 普及+/提高−
- [P1531 I Hate It](https://www.luogu.com.cn/problem/P1531) · 普及+/提高−
- [P2357 守墓人](https://www.luogu.com.cn/problem/P2357) · 普及+/提高−
- [P4145 上帝造题的七分钟 2 / 花神游历各国](https://www.luogu.com.cn/problem/P4145) · 提高
- [P1471 方差](https://www.luogu.com.cn/problem/P1471) · 提高
- [P13977 数列分块入门 2](https://www.luogu.com.cn/problem/P13977) · 提高
- [P13978 数列分块入门 3](https://www.luogu.com.cn/problem/P13978) · 提高
- [P13980 数列分块入门 5](https://www.luogu.com.cn/problem/P13980) · 提高
- [P4198 楼房重建](https://www.luogu.com.cn/problem/P4198) · 提高+/省选−
- [P10590 磁力块](https://www.luogu.com.cn/problem/P10590) · 省选/NOI−
- [P2137 Gty的妹子树](https://www.luogu.com.cn/problem/P2137) · 省选/NOI−
- [P2147 [SDOI2008] 洞穴勘测](https://www.luogu.com.cn/problem/P2147) · 省选/NOI−
- [P3247 [HNOI2016] 最小公倍数](https://www.luogu.com.cn/problem/P3247) · 省选/NOI−
- [P3603 雪辉](https://www.luogu.com.cn/problem/P3603) · 省选/NOI−
- [P3700 [CQOI2017] 小 Q 的表格](https://www.luogu.com.cn/problem/P3700) · 省选/NOI−
- [P3707 [SDOI2017] 相关分析](https://www.luogu.com.cn/problem/P3707) · 省选/NOI−
- [P3710 方方方的数据结构](https://www.luogu.com.cn/problem/P3710) · 省选/NOI−
- [P3730 曼哈顿交易](https://www.luogu.com.cn/problem/P3730) · 省选/NOI−
- [P3839 [IOI 2017] The Big Prize](https://www.luogu.com.cn/problem/P3839) · 省选/NOI−
- [P3863 序列](https://www.luogu.com.cn/problem/P3863) · 省选/NOI−
- [P2075 区间 LIS](https://www.luogu.com.cn/problem/P2075) · NOI/NOI+/CTSC

**莫队（基础）**（12 题）

- [P3834 【模板】可持久化线段树 2（静态区间第 k 小）](https://www.luogu.com.cn/problem/P3834) · 提高+/省选−
- [P13984 数列分块入门 9](https://www.luogu.com.cn/problem/P13984) · 省选/NOI−
- [P2336 [SCOI2012] 喵星球上的点名](https://www.luogu.com.cn/problem/P2336) · 省选/NOI−
- [P3246 [HNOI2016] 序列](https://www.luogu.com.cn/problem/P3246) · 省选/NOI−
- [P3604 美好的每一天](https://www.luogu.com.cn/problem/P3604) · 省选/NOI−
- [P3674 小清新人渣的本愿](https://www.luogu.com.cn/problem/P3674) · 省选/NOI−
- [P3730 曼哈顿交易](https://www.luogu.com.cn/problem/P3730) · 省选/NOI−
- [P4074 [WC2013] 糖果公园](https://www.luogu.com.cn/problem/P4074) · 省选/NOI−
- [P4175 [CTSC2008] 网络管理](https://www.luogu.com.cn/problem/P4175) · 省选/NOI−
- [P4477 [BJWC2018] 基础匹配算法练习题](https://www.luogu.com.cn/problem/P4477) · 省选/NOI−
- [P4587 [FJOI2016] 神秘数](https://www.luogu.com.cn/problem/P4587) · 省选/NOI−
- [P4688 [Ynoi Easy Round 2016] 掉进兔子洞](https://www.luogu.com.cn/problem/P4688) · 省选/NOI−

**莫队（带修改）**（10 题）

- [P2336 [SCOI2012] 喵星球上的点名](https://www.luogu.com.cn/problem/P2336) · 省选/NOI−
- [P3246 [HNOI2016] 序列](https://www.luogu.com.cn/problem/P3246) · 省选/NOI−
- [P3604 美好的每一天](https://www.luogu.com.cn/problem/P3604) · 省选/NOI−
- [P3674 小清新人渣的本愿](https://www.luogu.com.cn/problem/P3674) · 省选/NOI−
- [P3730 曼哈顿交易](https://www.luogu.com.cn/problem/P3730) · 省选/NOI−
- [P4074 [WC2013] 糖果公园](https://www.luogu.com.cn/problem/P4074) · 省选/NOI−
- [P4175 [CTSC2008] 网络管理](https://www.luogu.com.cn/problem/P4175) · 省选/NOI−
- [P4477 [BJWC2018] 基础匹配算法练习题](https://www.luogu.com.cn/problem/P4477) · 省选/NOI−
- [P4587 [FJOI2016] 神秘数](https://www.luogu.com.cn/problem/P4587) · 省选/NOI−
- [P4688 [Ynoi Easy Round 2016] 掉进兔子洞](https://www.luogu.com.cn/problem/P4688) · 省选/NOI−

**CDQ 分治**（12 题）

- [P3431 [POI 2005] AUT-The Bus](https://www.luogu.com.cn/problem/P3431) · 提高
- [P3287 [SCOI2014] 方伯伯的玉米田](https://www.luogu.com.cn/problem/P3287) · 提高+/省选−
- [P2487 [SDOI2011] 拦截导弹](https://www.luogu.com.cn/problem/P2487) · 省选/NOI−
- [P2877 [USACO07JAN] Cow School G](https://www.luogu.com.cn/problem/P2877) · 省选/NOI−
- [P3122 [USACO15FEB] Fencing the Herd G](https://www.luogu.com.cn/problem/P3122) · 省选/NOI−
- [P3206 [HNOI2010] 城市建设](https://www.luogu.com.cn/problem/P3206) · 省选/NOI−
- [P3350 [ZJOI2016] 旅行者](https://www.luogu.com.cn/problem/P3350) · 省选/NOI−
- [P3364 Cool loves touli](https://www.luogu.com.cn/problem/P3364) · 省选/NOI−
- [P3759 [TJOI2017] 不勤劳的图书管理员](https://www.luogu.com.cn/problem/P3759) · 省选/NOI−
- [P3769 [CH弱省胡策R2] TATT](https://www.luogu.com.cn/problem/P3769) · 省选/NOI−
- [P4027 [NOI2007] 货币兑换](https://www.luogu.com.cn/problem/P4027) · 省选/NOI−
- [P4093 [HEOI2016/TJOI2016] 序列](https://www.luogu.com.cn/problem/P4093) · 省选/NOI−

#### 其他高级结构

**Dancing Links**（6 题）

- [P1784 数独](https://www.luogu.com.cn/problem/P1784) · 普及
- [P10481 [SEERC 2005] Sudoku](https://www.luogu.com.cn/problem/P10481) · 普及+/提高−
- [P1074 [NOIP 2009 提高组] 靶形数独](https://www.luogu.com.cn/problem/P1074) · 提高
- [P10482 Sudoku 2](https://www.luogu.com.cn/problem/P10482) · 提高
- [P4205 [NOI2005] 智慧珠游戏](https://www.luogu.com.cn/problem/P4205) · 省选/NOI−
- [P4929 【模板】舞蹈链（DLX）](https://www.luogu.com.cn/problem/P4929) · 省选/NOI−

**仙人掌**（10 题）

- [P2478 [SDOI2010] 城市规划](https://www.luogu.com.cn/problem/P2478) · 省选/NOI−
- [P3180 [HAOI2016] 地图](https://www.luogu.com.cn/problem/P3180) · 省选/NOI−
- [P3687 [ZJOI2017] 仙人掌](https://www.luogu.com.cn/problem/P3687) · 省选/NOI−
- [P4244 [SHOI2008] 仙人掌图 II](https://www.luogu.com.cn/problem/P4244) · 省选/NOI−
- [P4410 [HNOI2009] 无归岛](https://www.luogu.com.cn/problem/P4410) · 省选/NOI−
- [P4649 [IOI 2007] training 训练路径 ](https://www.luogu.com.cn/problem/P4649) · 省选/NOI−
- [P6335 [COCI 2007/2008 #1] STAZA](https://www.luogu.com.cn/problem/P6335) · 省选/NOI−
- [P6618 岛屿 Island](https://www.luogu.com.cn/problem/P6618) · 省选/NOI−
- [P12902 [NERC 2020] Cactus Not Enough](https://www.luogu.com.cn/problem/P12902) · 省选/NOI−
- [P16596 【四川省集】仙人掌最小值查询](https://www.luogu.com.cn/problem/P16596) · 省选/NOI−

### 3 搜索与图论（542 题）

#### 搜索

**BFS：Flood Fill**（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−

**BFS：最短路模型**（33 题）

- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1825 [USACO11OPEN] Corn Maze S](https://www.luogu.com.cn/problem/P1825) · 普及
- [P3371 【模板】单源最短路径（弱化版）](https://www.luogu.com.cn/problem/P3371) · 普及
- [P4779 【模板】单源最短路径（标准版）](https://www.luogu.com.cn/problem/P4779) · 普及
- [P2648 赚钱](https://www.luogu.com.cn/problem/P2648) · 普及
- [P5651 基础最短路练习题](https://www.luogu.com.cn/problem/P5651) · 普及
- [P2285 [HNOI2004] 打鼹鼠](https://www.luogu.com.cn/problem/P2285) · 普及
- [P2622 关灯问题 II](https://www.luogu.com.cn/problem/P2622) · 普及
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1608 路径统计](https://www.luogu.com.cn/problem/P1608) · 普及+/提高−
- [P4568 [JLOI2011] 飞行路线](https://www.luogu.com.cn/problem/P4568) · 普及+/提高−
- [P5837 [USACO19DEC] Milk Pumping G](https://www.luogu.com.cn/problem/P5837) · 普及+/提高−
- [P3393 逃离僵尸岛](https://www.luogu.com.cn/problem/P3393) · 普及+/提高−
- [P1875 佳佳的魔法药水【数据有误】](https://www.luogu.com.cn/problem/P1875) · 普及+/提高−
- [P1948 [USACO08JAN] Telephone Lines S](https://www.luogu.com.cn/problem/P1948) · 普及+/提高−
- [P9751 [CSP-J 2023] 旅游巴士](https://www.luogu.com.cn/problem/P9751) · 普及+/提高−
- [P2761 软件补丁问题](https://www.luogu.com.cn/problem/P2761) · 普及+/提高−
- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−
- [P5304 [GXOI/GZOI2019] 旅行者](https://www.luogu.com.cn/problem/P5304) · 提高
- [P2446 [SDOI2010] 大陆争霸](https://www.luogu.com.cn/problem/P2446) · 提高
- [P3489 [POI 2009] WIE-Hexer](https://www.luogu.com.cn/problem/P3489) · 提高
- [P6096 [JSOI2015] 地铁线路](https://www.luogu.com.cn/problem/P6096) · 提高
- [P2865 [USACO06NOV] Roadblocks G](https://www.luogu.com.cn/problem/P2865) · 提高
- [P3403 跳楼机](https://www.luogu.com.cn/problem/P3403) · 提高
- [P3632 [APIO2011] 寻路](https://www.luogu.com.cn/problem/P3632) · 省选/NOI−

**BFS：多源 BFS**（10 题）

- [P1032 [NOIP 2002 提高组] 字串变换（疑似错题）](https://www.luogu.com.cn/problem/P1032) · 普及+/提高−
- [P1126 [CERC1996] 机器人搬重物](https://www.luogu.com.cn/problem/P1126) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1225 [CEOI 1999] 黑白棋游戏](https://www.luogu.com.cn/problem/P1225) · 普及+/提高−
- [P1363 幻象迷宫](https://www.luogu.com.cn/problem/P1363) · 普及+/提高−
- [P1379 八数码难题](https://www.luogu.com.cn/problem/P1379) · 普及+/提高−
- [P1514 [NOIP 2010 提高组] 引水入城](https://www.luogu.com.cn/problem/P1514) · 提高
- [P1710 地铁涨价](https://www.luogu.com.cn/problem/P1710) · 提高
- [P1822 魔法指纹](https://www.luogu.com.cn/problem/P1822) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高

**BFS：最小步数模型**（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−

**BFS：双端队列广搜**（10 题）

- [P1126 [CERC1996] 机器人搬重物](https://www.luogu.com.cn/problem/P1126) · 普及+/提高−
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P2219 [HAOI2007] 修筑绿化带](https://www.luogu.com.cn/problem/P2219) · 提高
- [P2254 [NOI2005] 瑰丽华尔兹](https://www.luogu.com.cn/problem/P2254) · 提高
- [P2569 [SCOI2010] 股票交易](https://www.luogu.com.cn/problem/P2569) · 提高
- [P2738 [USACO4.1] 篱笆回路 Fence Loops](https://www.luogu.com.cn/problem/P2738) · 提高
- [P2827 [NOIP 2016 提高组] 蚯蚓](https://www.luogu.com.cn/problem/P2827) · 提高
- [P2923 [USACO08DEC] Winning Checkers G](https://www.luogu.com.cn/problem/P2923) · 提高
- [P3071 [USACO13JAN] Seating G](https://www.luogu.com.cn/problem/P3071) · 提高
- [P3419 [POI 2005] SAM-Toy Cars](https://www.luogu.com.cn/problem/P3419) · 提高

**BFS：双向广搜**（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−

**BFS：A***（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−

**DFS：连通性模型**（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−

**DFS：搜索顺序**（37 题）

- [P2670 [NOIP 2015 普及组] 扫雷游戏](https://www.luogu.com.cn/problem/P2670) · 入门
- [P1149 [NOIP 2008 提高组] 火柴棒等式](https://www.luogu.com.cn/problem/P1149) · 普及−
- [P2036 [COCI 2008/2009 #2] PERKET](https://www.luogu.com.cn/problem/P2036) · 普及−
- [P4913 【深基16.例3】二叉树深度](https://www.luogu.com.cn/problem/P4913) · 普及−
- [P1605 迷宫](https://www.luogu.com.cn/problem/P1605) · 普及−
- [P1596 [USACO10OCT] Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及−
- [P1101 单词方阵](https://www.luogu.com.cn/problem/P1101) · 普及−
- [P2404 自然数的拆分问题](https://www.luogu.com.cn/problem/P2404) · 普及−
- [P1679 神奇的四次方数](https://www.luogu.com.cn/problem/P1679) · 普及−
- [P1061 [NOIP 2006 普及组] Jam 的计数法](https://www.luogu.com.cn/problem/P1061) · 普及
- [P1219 [USACO1.5] 八皇后 Checker Challenge](https://www.luogu.com.cn/problem/P1219) · 普及
- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P2895 [USACO08FEB] Meteor Shower S](https://www.luogu.com.cn/problem/P2895) · 普及
- [P1238 走迷宫](https://www.luogu.com.cn/problem/P1238) · 普及
- [P2960 [USACO09OCT] Invasion of the Milkweed G](https://www.luogu.com.cn/problem/P2960) · 普及
- [SP4580 ABCDEF](https://www.luogu.com.cn/problem/SP4580) · 普及
- [P1874 快速求和](https://www.luogu.com.cn/problem/P1874) · 普及
- [P1013 [NOIP 1998 提高组] 进制位](https://www.luogu.com.cn/problem/P1013) · 普及+/提高−
- [P4799 [CEOI 2015] 世界冰球锦标赛 (Day2)](https://www.luogu.com.cn/problem/P4799) · 普及+/提高−
- [SP7579 YOKOF - Power Calculus](https://www.luogu.com.cn/problem/SP7579) · 普及+/提高−
- [P1441 砝码称重](https://www.luogu.com.cn/problem/P1441) · 普及+/提高−
- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−
- [P2668 [NOIP 2015 提高组] 斗地主](https://www.luogu.com.cn/problem/P2668) · 提高
- [P2324 [SCOI2005] 骑士精神](https://www.luogu.com.cn/problem/P2324) · 提高
- [P5507 机关](https://www.luogu.com.cn/problem/P5507) · 提高
- [P2831 [NOIP 2016 提高组] 愤怒的小鸟](https://www.luogu.com.cn/problem/P2831) · 提高
- [P4127 [AHOI2009] 同类分布](https://www.luogu.com.cn/problem/P4127) · 提高
- [P1514 [NOIP 2010 提高组] 引水入城](https://www.luogu.com.cn/problem/P1514) · 提高

**DFS：剪枝与优化**（21 题）

- [P1036 [NOIP 2002 普及组] 选数](https://www.luogu.com.cn/problem/P1036) · 普及−
- [P2003 [CRCI2007-2008] PLATFORME 平板](https://www.luogu.com.cn/problem/P2003) · 普及−
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P2340 [USACO03FALL] Cow Exhibition G](https://www.luogu.com.cn/problem/P2340) · 普及
- [P3956 [NOIP 2017 普及组] 棋盘](https://www.luogu.com.cn/problem/P3956) · 普及+/提高−
- [P1032 [NOIP 2002 提高组] 字串变换（疑似错题）](https://www.luogu.com.cn/problem/P1032) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1731 [NOI1999] 生日蛋糕](https://www.luogu.com.cn/problem/P1731) · 普及+/提高−
- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1120 [CERC 1995] 小木棍](https://www.luogu.com.cn/problem/P1120) · 提高
- [CF525E Anya and Cubes](https://www.luogu.com.cn/problem/CF525E) · 提高
- [P1312 [NOIP 2011 提高组] Mayan 游戏](https://www.luogu.com.cn/problem/P1312) · 提高
- [P1528 切蛋糕【疑似错题】](https://www.luogu.com.cn/problem/P1528) · 提高
- [P1463 [POI 2001 R1 / ZJOI2006 / HAOI2007] 反素数](https://www.luogu.com.cn/problem/P1463) · 提高
- [P1074 [NOIP 2009 提高组] 靶形数独](https://www.luogu.com.cn/problem/P1074) · 提高
- [P1092 [NOIP 2004 提高组] 虫食算](https://www.luogu.com.cn/problem/P1092) · 提高
- [P1283 [ICPC 1999 Tehran R] 平板涂色](https://www.luogu.com.cn/problem/P1283) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P1559 运动员最佳匹配问题](https://www.luogu.com.cn/problem/P1559) · 提高
- [P1585 魔法阵](https://www.luogu.com.cn/problem/P1585) · 提高
- [P1763 埃及分数](https://www.luogu.com.cn/problem/P1763) · 提高+/省选−

**DFS：迭代加深**（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−

**DFS：双向 DFS**（10 题）

- [P1092 [NOIP 2004 提高组] 虫食算](https://www.luogu.com.cn/problem/P1092) · 提高
- [P1120 [CERC 1995] 小木棍](https://www.luogu.com.cn/problem/P1120) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1245 电话号码](https://www.luogu.com.cn/problem/P1245) · 提高
- [P1283 [ICPC 1999 Tehran R] 平板涂色](https://www.luogu.com.cn/problem/P1283) · 提高
- [P1312 [NOIP 2011 提高组] Mayan 游戏](https://www.luogu.com.cn/problem/P1312) · 提高
- [P1463 [POI 2001 R1 / ZJOI2006 / HAOI2007] 反素数](https://www.luogu.com.cn/problem/P1463) · 提高
- [P1477 [NOI2008] 假面舞会](https://www.luogu.com.cn/problem/P1477) · 提高
- [P1399 [NOI2013] 快餐店](https://www.luogu.com.cn/problem/P1399) · 提高+/省选−
- [P1232 [NOI2013] 树的计数](https://www.luogu.com.cn/problem/P1232) · 省选/NOI−

**DFS：IDA***（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−

#### 图基础

**树与图存储（邻接表）**（10 题）

- [B3625 迷宫寻路](https://www.luogu.com.cn/problem/B3625) · 普及−
- [B4292 [蓝桥杯青少年组省赛 2022] 路线](https://www.luogu.com.cn/problem/B4292) · 普及−
- [P5318 【深基18.例3】查找文献](https://www.luogu.com.cn/problem/P5318) · 普及−
- [P10109 [GESP202312 六级] 工作沟通](https://www.luogu.com.cn/problem/P10109) · 普及−
- [P10477 [NWERC 2003] Subway tree systems](https://www.luogu.com.cn/problem/P10477) · 普及
- [P10722 [GESP202406 六级] 二叉树](https://www.luogu.com.cn/problem/P10722) · 普及
- [P11280 「GFOI Round 2」Jom & Terry](https://www.luogu.com.cn/problem/P11280) · 普及
- [P14552 [ROI 2013 Day1] 乌拉尔冰球赛](https://www.luogu.com.cn/problem/P14552) · 普及
- [P17014 [GESP202606 七级] 染色](https://www.luogu.com.cn/problem/P17014) · 普及
- [P17459 [GESP202609 七级] 必经之路](https://www.luogu.com.cn/problem/P17459) · 普及

**树与图遍历**（11 题）

- [B3625 迷宫寻路](https://www.luogu.com.cn/problem/B3625) · 普及−
- [B4292 [蓝桥杯青少年组省赛 2022] 路线](https://www.luogu.com.cn/problem/B4292) · 普及−
- [P5318 【深基18.例3】查找文献](https://www.luogu.com.cn/problem/P5318) · 普及−
- [P10109 [GESP202312 六级] 工作沟通](https://www.luogu.com.cn/problem/P10109) · 普及−
- [P10477 [NWERC 2003] Subway tree systems](https://www.luogu.com.cn/problem/P10477) · 普及
- [P10722 [GESP202406 六级] 二叉树](https://www.luogu.com.cn/problem/P10722) · 普及
- [P11280 「GFOI Round 2」Jom & Terry](https://www.luogu.com.cn/problem/P11280) · 普及
- [P14552 [ROI 2013 Day1] 乌拉尔冰球赛](https://www.luogu.com.cn/problem/P14552) · 普及
- [P17014 [GESP202606 七级] 染色](https://www.luogu.com.cn/problem/P17014) · 普及
- [P17459 [GESP202609 七级] 必经之路](https://www.luogu.com.cn/problem/P17459) · 普及
- [P1892 [BalticOI 2003] 团伙 (Day 2)](https://www.luogu.com.cn/problem/P1892) · 普及+/提高−

**拓扑排序**（18 题）

- [P7113 [NOIP2020] 排水系统](https://www.luogu.com.cn/problem/P7113) · 普及
- [P4017 最大食物链计数](https://www.luogu.com.cn/problem/P4017) · 普及
- [P1113 [USACO02FEB] 杂务](https://www.luogu.com.cn/problem/P1113) · 普及
- [P1807 最长路](https://www.luogu.com.cn/problem/P1807) · 普及
- [P3243 [HNOI2015] 菜肴制作](https://www.luogu.com.cn/problem/P3243) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1983 [NOIP 2013 普及组] 车站分级](https://www.luogu.com.cn/problem/P1983) · 普及+/提高−
- [P1038 [NOIP 2003 提高组] 神经网络](https://www.luogu.com.cn/problem/P1038) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1347 [ECNA 2001] 排序](https://www.luogu.com.cn/problem/P1347) · 普及+/提高−
- [P1685 游览](https://www.luogu.com.cn/problem/P1685) · 普及+/提高−
- [P2169 正则表达式](https://www.luogu.com.cn/problem/P2169) · 普及+/提高−
- [P2656 采蘑菇](https://www.luogu.com.cn/problem/P2656) · 普及+/提高−
- [P2881 [USACO07MAR]      Ranking      the      Cows      G](https://www.luogu.com.cn/problem/P2881) · 普及+/提高−
- [P2899 [USACO08JAN] Cell Phone Network G](https://www.luogu.com.cn/problem/P2899) · 普及+/提高−
- [P3008 [USACO11JAN] Roads and Planes G](https://www.luogu.com.cn/problem/P3008) · 提高
- [P3953 [NOIP 2017 提高组] 逛公园](https://www.luogu.com.cn/problem/P3953) · 提高+/省选−
- [P7077 [CSP-S 2020] 函数调用](https://www.luogu.com.cn/problem/P7077) · 提高+/省选−

#### 最短路

**单源最短路：建图方式**（10 题）

- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P1442 铁球落地](https://www.luogu.com.cn/problem/P1442) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P1772 [ZJOI2006] 物流运输](https://www.luogu.com.cn/problem/P1772) · 提高
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高
- [P1813 拯救小 tim](https://www.luogu.com.cn/problem/P1813) · 提高
- [P1841 [JSOI2007] 重要的城市](https://www.luogu.com.cn/problem/P1841) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高

**单源最短路：综合应用**（10 题）

- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P1442 铁球落地](https://www.luogu.com.cn/problem/P1442) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P1772 [ZJOI2006] 物流运输](https://www.luogu.com.cn/problem/P1772) · 提高
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高
- [P1813 拯救小 tim](https://www.luogu.com.cn/problem/P1813) · 提高
- [P1841 [JSOI2007] 重要的城市](https://www.luogu.com.cn/problem/P1841) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高

**单源最短路：扩展应用**（10 题）

- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P1442 铁球落地](https://www.luogu.com.cn/problem/P1442) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P1772 [ZJOI2006] 物流运输](https://www.luogu.com.cn/problem/P1772) · 提高
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高
- [P1813 拯救小 tim](https://www.luogu.com.cn/problem/P1813) · 提高
- [P1841 [JSOI2007] 重要的城市](https://www.luogu.com.cn/problem/P1841) · 提高
- [P1261 [CERC2002] 服务器储存信息问题](https://www.luogu.com.cn/problem/P1261) · 省选/NOI−

**Floyd 算法及变形**（23 题）

- [P1037 [NOIP 2002 普及组] 产生数](https://www.luogu.com.cn/problem/P1037) · 普及
- [P2910 [USACO08OPEN] Clear And Present Danger S](https://www.luogu.com.cn/problem/P2910) · 普及
- [P3905 道路重建](https://www.luogu.com.cn/problem/P3905) · 普及
- [P1744 采购特价商品](https://www.luogu.com.cn/problem/P1744) · 普及
- [P2888 [USACO07NOV] Cow Hurdles S](https://www.luogu.com.cn/problem/P2888) · 普及
- [P6175 无向图的最小环问题](https://www.luogu.com.cn/problem/P6175) · 普及
- [B3611 【模板】传递闭包](https://www.luogu.com.cn/problem/B3611) · 普及
- [P2419 [USACO08JAN] Cow Contest S](https://www.luogu.com.cn/problem/P2419) · 普及
- [P10944 Going from u to v or from v to u?](https://www.luogu.com.cn/problem/P10944) · 普及
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P2047 [NOI2007] 社交网络](https://www.luogu.com.cn/problem/P2047) · 普及+/提高−
- [P6464 [传智杯 #2 决赛] 传送门](https://www.luogu.com.cn/problem/P6464) · 普及+/提高−
- [P1613 跑路](https://www.luogu.com.cn/problem/P1613) · 普及+/提高−
- [P2966 [USACO09DEC] Cow Toll Paths G](https://www.luogu.com.cn/problem/P2966) · 提高
- [P10927 [CEOI 1999] Sightseeing trip](https://www.luogu.com.cn/problem/P10927) · 提高
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P1841 [JSOI2007] 重要的城市](https://www.luogu.com.cn/problem/P1841) · 提高
- [P1850 [NOIP 2016 提高组] 换教室](https://www.luogu.com.cn/problem/P1850) · 提高
- [P5839 [USACO19DEC] Moortal Cowmbat G](https://www.luogu.com.cn/problem/P5839) · 提高
- [P7271 [BalticOI 2002] Speed Limits (Day1)](https://www.luogu.com.cn/problem/P7271) · 提高
- [P10339 [THUSC 2019] 补给计划](https://www.luogu.com.cn/problem/P10339) · 提高
- [P7516 [省选联考 2021 A/B 卷] 图函数](https://www.luogu.com.cn/problem/P7516) · 省选/NOI−

**SPFA 求负环**（10 题）

- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P1442 铁球落地](https://www.luogu.com.cn/problem/P1442) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P1772 [ZJOI2006] 物流运输](https://www.luogu.com.cn/problem/P1772) · 提高
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高
- [P1813 拯救小 tim](https://www.luogu.com.cn/problem/P1813) · 提高
- [P1841 [JSOI2007] 重要的城市](https://www.luogu.com.cn/problem/P1841) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高

**差分约束**（13 题）

- [P1993 小 K 的农场](https://www.luogu.com.cn/problem/P1993) · 普及+/提高−
- [P5960 【模板】差分约束](https://www.luogu.com.cn/problem/P5960) · 普及+/提高−
- [P3275 [SCOI2011] 糖果](https://www.luogu.com.cn/problem/P3275) · 提高
- [P2474 [SCOI2008] 天平](https://www.luogu.com.cn/problem/P2474) · 省选/NOI−
- [P3084 [USACO13OPEN] Photo G](https://www.luogu.com.cn/problem/P3084) · 省选/NOI−
- [P5532 [CCO 2019] Sirtet](https://www.luogu.com.cn/problem/P5532) · 省选/NOI−
- [P7515 [省选联考 2021 A 卷] 矩阵游戏](https://www.luogu.com.cn/problem/P7515) · 省选/NOI−
- [P11427 [清华集训 2024] 绝顶之战](https://www.luogu.com.cn/problem/P11427) · 省选/NOI−
- [P17588 UTVPI](https://www.luogu.com.cn/problem/P17588) · 省选/NOI−
- [P1117 [NOI2016] 优秀的拆分](https://www.luogu.com.cn/problem/P1117) · 省选/NOI−
- [P1600 [NOIP 2016 提高组] 天天爱跑步](https://www.luogu.com.cn/problem/P1600) · 省选/NOI−
- [P2463 [SDOI2008] Sandy 的卡片](https://www.luogu.com.cn/problem/P2463) · 省选/NOI−
- [P3228 [HNOI2013] 数列](https://www.luogu.com.cn/problem/P3228) · 省选/NOI−

#### 最小生成树

**最小生成树：典型应用**（26 题）

- [P1902 刺杀大使](https://www.luogu.com.cn/problem/P1902) · 普及
- [P1396 营救](https://www.luogu.com.cn/problem/P1396) · 普及
- [P1661 扩散](https://www.luogu.com.cn/problem/P1661) · 普及
- [P1111 修复公路](https://www.luogu.com.cn/problem/P1111) · 普及
- [P3366 【模板】最小生成树](https://www.luogu.com.cn/problem/P3366) · 普及
- [P2330 [SCOI2005] 繁忙的都市](https://www.luogu.com.cn/problem/P2330) · 普及
- [P1547 [USACO05MAR] Out of Hay S](https://www.luogu.com.cn/problem/P1547) · 普及
- [P1194 买礼物](https://www.luogu.com.cn/problem/P1194) · 普及
- [P1195 口袋的天空](https://www.luogu.com.cn/problem/P1195) · 普及
- [P1550 [USACO08OCT] Watering Hole G](https://www.luogu.com.cn/problem/P1550) · 普及
- [P2323 [HNOI2006] 公路修建问题](https://www.luogu.com.cn/problem/P2323) · 普及+/提高−
- [P4047 [JSOI2010] 部落划分](https://www.luogu.com.cn/problem/P4047) · 普及+/提高−
- [CF1245D Shichikuji and Power Grid](https://www.luogu.com.cn/problem/CF1245D) · 普及+/提高−
- [P3623 [APIO2008] 免费道路](https://www.luogu.com.cn/problem/P3623) · 普及+/提高−
- [P1265 公路修建](https://www.luogu.com.cn/problem/P1265) · 普及+/提高−
- [P1340 [IOI 2003] 兽径管理](https://www.luogu.com.cn/problem/P1340) · 普及+/提高−
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高
- [P14362 [CSP-S 2025] 道路修复](https://www.luogu.com.cn/problem/P14362) · 提高
- [P1370 Charlie 的云笔记序列](https://www.luogu.com.cn/problem/P1370) · 提高
- [P1967 [NOIP 2013 提高组] 货车运输](https://www.luogu.com.cn/problem/P1967) · 提高
- [P2266 爱的供养](https://www.luogu.com.cn/problem/P2266) · 提高
- [P2573 [SCOI2012] 滑雪](https://www.luogu.com.cn/problem/P2573) · 提高
- [P2632 Explorer](https://www.luogu.com.cn/problem/P2632) · 提高
- [P3104 [USACO14MAR] Counting Friends G](https://www.luogu.com.cn/problem/P3104) · 提高
- [P3141 [USACO16FEB] Fenced In P](https://www.luogu.com.cn/problem/P3141) · 提高
- [CF1120D Power Tree](https://www.luogu.com.cn/problem/CF1120D) · 省选/NOI−

**最小生成树：扩展应用**（10 题）

- [P2076 曼哈顿距离最小生成树](https://www.luogu.com.cn/problem/P2076) · 省选/NOI−
- [P2387 [NOI2014] 魔法森林](https://www.luogu.com.cn/problem/P2387) · 省选/NOI−
- [P2792 [JSOI2008] 小店购物](https://www.luogu.com.cn/problem/P2792) · 省选/NOI−
- [P2906 [USACO08OPEN] Cow Neighborhoods G](https://www.luogu.com.cn/problem/P2906) · 省选/NOI−
- [P3037 [USACO11DEC] Simplifying the Farm G](https://www.luogu.com.cn/problem/P3037) · 省选/NOI−
- [P3206 [HNOI2010] 城市建设](https://www.luogu.com.cn/problem/P3206) · 省选/NOI−
- [P3249 [HNOI2016] 矿区](https://www.luogu.com.cn/problem/P3249) · 省选/NOI−
- [P3264 [JLOI2015] 管道连接](https://www.luogu.com.cn/problem/P3264) · 省选/NOI−
- [P3280 [SCOI2013] 摩托车交易](https://www.luogu.com.cn/problem/P3280) · 省选/NOI−
- [P3317 [SDOI2014] 重建](https://www.luogu.com.cn/problem/P3317) · 省选/NOI−

#### 二分图

**染色法**（10 题）

- [P1263 [CEOI 2002] Royal guards](https://www.luogu.com.cn/problem/P1263) · 省选/NOI−
- [P1402 酒店之王](https://www.luogu.com.cn/problem/P1402) · 省选/NOI−
- [P1963 [NOI2009] 变换序列](https://www.luogu.com.cn/problem/P1963) · 省选/NOI−
- [P2172 [国家集训队] 部落战争](https://www.luogu.com.cn/problem/P2172) · 省选/NOI−
- [P2175 小Z的游戏分队](https://www.luogu.com.cn/problem/P2175) · 省选/NOI−
- [P2423 [HEOI2012] 朋友圈](https://www.luogu.com.cn/problem/P2423) · 省选/NOI−
- [P2445 [SDOI2005] 动物园](https://www.luogu.com.cn/problem/P2445) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P2764 最小路径覆盖问题](https://www.luogu.com.cn/problem/P2764) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−

**匈牙利算法**（10 题）

- [P1263 [CEOI 2002] Royal guards](https://www.luogu.com.cn/problem/P1263) · 省选/NOI−
- [P1402 酒店之王](https://www.luogu.com.cn/problem/P1402) · 省选/NOI−
- [P1963 [NOI2009] 变换序列](https://www.luogu.com.cn/problem/P1963) · 省选/NOI−
- [P2172 [国家集训队] 部落战争](https://www.luogu.com.cn/problem/P2172) · 省选/NOI−
- [P2175 小Z的游戏分队](https://www.luogu.com.cn/problem/P2175) · 省选/NOI−
- [P2423 [HEOI2012] 朋友圈](https://www.luogu.com.cn/problem/P2423) · 省选/NOI−
- [P2445 [SDOI2005] 动物园](https://www.luogu.com.cn/problem/P2445) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P2764 最小路径覆盖问题](https://www.luogu.com.cn/problem/P2764) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−

**二分图匹配**（15 题）

- [P1330 封锁阳光大学](https://www.luogu.com.cn/problem/P1330) · 普及
- [P1525 [NOIP 2010 提高组] 关押罪犯](https://www.luogu.com.cn/problem/P1525) · 普及+/提高−
- [P3386 【模板】二分图最大匹配](https://www.luogu.com.cn/problem/P3386) · 普及+/提高−
- [P2756 飞行员配对方案问题](https://www.luogu.com.cn/problem/P2756) · 普及+/提高−
- [P1407 [国家集训队] 稳定婚姻](https://www.luogu.com.cn/problem/P1407) · 提高
- [P1402 酒店之王](https://www.luogu.com.cn/problem/P1402) · 省选/NOI−
- [P2764 最小路径覆盖问题](https://www.luogu.com.cn/problem/P2764) · 省选/NOI−
- [P1263 [CEOI 2002] Royal guards](https://www.luogu.com.cn/problem/P1263) · 省选/NOI−
- [P1963 [NOI2009] 变换序列](https://www.luogu.com.cn/problem/P1963) · 省选/NOI−
- [P2172 [国家集训队] 部落战争](https://www.luogu.com.cn/problem/P2172) · 省选/NOI−
- [P2175 小Z的游戏分队](https://www.luogu.com.cn/problem/P2175) · 省选/NOI−
- [P2423 [HEOI2012] 朋友圈](https://www.luogu.com.cn/problem/P2423) · 省选/NOI−
- [P2445 [SDOI2005] 动物园](https://www.luogu.com.cn/problem/P2445) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−

#### 图论进阶

**最近公共祖先 LCA**（19 题）

- [P3884 [JLOI2009] 二叉树问题](https://www.luogu.com.cn/problem/P3884) · 普及
- [P3379 【模板】最近公共祖先（LCA）](https://www.luogu.com.cn/problem/P3379) · 普及
- [P5836 [USACO19DEC] Milk Visits S](https://www.luogu.com.cn/problem/P5836) · 普及
- [P10113 [GESP202312 八级] 大量的工作沟通](https://www.luogu.com.cn/problem/P10113) · 普及
- [P5002 专心OI - 找祖先](https://www.luogu.com.cn/problem/P5002) · 普及
- [P8805 [蓝桥杯 2022 国 B] 机房](https://www.luogu.com.cn/problem/P8805) · 普及+/提高−
- [P6869 [COCI 2019/2020 #5] Putovanje](https://www.luogu.com.cn/problem/P6869) · 普及+/提高−
- [P8972 『GROI-R1』 一切都已过去](https://www.luogu.com.cn/problem/P8972) · 普及+/提高−
- [P9433 [NAPC-#1] Stage5 - Conveyors](https://www.luogu.com.cn/problem/P9433) · 提高
- [P1852 [国家集训队] 跳跳棋](https://www.luogu.com.cn/problem/P1852) · 省选/NOI−
- [P1600 [NOIP 2016 提高组] 天天爱跑步](https://www.luogu.com.cn/problem/P1600) · 省选/NOI−
- [P2495 【模板】虚树 / [SDOI2011] 消耗战](https://www.luogu.com.cn/problem/P2495) · 省选/NOI−
- [P2542 [AHOI2005] 航线规划](https://www.luogu.com.cn/problem/P2542) · 省选/NOI−
- [P3233 [HNOI2014] 世界树](https://www.luogu.com.cn/problem/P3233) · 省选/NOI−
- [P3241 [HNOI2015] 开店](https://www.luogu.com.cn/problem/P3241) · 省选/NOI−
- [P3242 [HNOI2015] 接水果](https://www.luogu.com.cn/problem/P3242) · 省选/NOI−
- [P3248 [HNOI2016] 树](https://www.luogu.com.cn/problem/P3248) · 省选/NOI−
- [P3250 [HNOI2016] 网络](https://www.luogu.com.cn/problem/P3250) · 省选/NOI−
- [P3292 [SCOI2016] 幸运数字](https://www.luogu.com.cn/problem/P3292) · 省选/NOI−

**有向图强连通分量 SCC**（23 题）

- [P3916 图的遍历](https://www.luogu.com.cn/problem/P3916) · 普及
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P2656 采蘑菇](https://www.luogu.com.cn/problem/P2656) · 普及+/提高−
- [P3387 【模板】缩点 / 强连通分量](https://www.luogu.com.cn/problem/P3387) · 普及+/提高−
- [P1262 [POI 1996 R3] 间谍网络](https://www.luogu.com.cn/problem/P1262) · 普及+/提高−
- [B3609 [图论与代数结构 701] 强连通分量](https://www.luogu.com.cn/problem/B3609) · 普及+/提高−
- [P2863 [USACO06JAN] The Cow Prom S](https://www.luogu.com.cn/problem/P2863) · 普及+/提高−
- [P1726 上白泽慧音](https://www.luogu.com.cn/problem/P1726) · 普及+/提高−
- [P2746 [IOI 1996 / USACO5.3] 校园网 Network of Schools](https://www.luogu.com.cn/problem/P2746) · 普及+/提高−
- [P2341 [USACO03FALL / HAOI2006] 受欢迎的牛 G](https://www.luogu.com.cn/problem/P2341) · 普及+/提高−
- [P3627 [APIO2009] 抢掠计划](https://www.luogu.com.cn/problem/P3627) · 普及+/提高−
- [P2812 校园网络 / [IOI 1996 / USACO5.3] 校园网 Network of Schools 加强版](https://www.luogu.com.cn/problem/P2812) · 提高
- [P2272 [ZJOI2007] 最大半连通子图](https://www.luogu.com.cn/problem/P2272) · 提高
- [P3825 [NOI2017] 游戏](https://www.luogu.com.cn/problem/P3825) · 提高+/省选−
- [P3731 [HAOI2017] 新型城市化](https://www.luogu.com.cn/problem/P3731) · 省选/NOI−
- [P4126 [AHOI2009] 最小割](https://www.luogu.com.cn/problem/P4126) · 省选/NOI−
- [P4436 [HNOI/AHOI2018] 游戏](https://www.luogu.com.cn/problem/P4436) · 省选/NOI−
- [P4637 [SHOI2011] 扫雷机器人](https://www.luogu.com.cn/problem/P4637) · 省选/NOI−
- [P4716 【模板】最小树形图](https://www.luogu.com.cn/problem/P4716) · 省选/NOI−
- [P4835 [JSOI2014] 学生选课](https://www.luogu.com.cn/problem/P4835) · 省选/NOI−
- [P5241 序列](https://www.luogu.com.cn/problem/P5241) · 省选/NOI−
- [P7422 「PMOI-2」城市](https://www.luogu.com.cn/problem/P7422) · 省选/NOI−
- [P9150 邮箱题](https://www.luogu.com.cn/problem/P9150) · 省选/NOI−

**无向图双连通分量 BCC**（21 题）

- [P3388 【模板】割点](https://www.luogu.com.cn/problem/P3388) · 普及+/提高−
- [P5058 [ZJOI2004] 嗅探器](https://www.luogu.com.cn/problem/P5058) · 普及+/提高−
- [UVA315 Network](https://www.luogu.com.cn/problem/UVA315) · 普及+/提高−
- [P8436 【模板】边双连通分量](https://www.luogu.com.cn/problem/P8436) · 普及+/提高−
- [P8435 【模板】点双连通分量](https://www.luogu.com.cn/problem/P8435) · 普及+/提高−
- [B3610 [图论与代数结构 801] 无向图的块](https://www.luogu.com.cn/problem/B3610) · 普及+/提高−
- [P3225 [ICPC 2011 WF / HNOI2012] 矿场搭建](https://www.luogu.com.cn/problem/P3225) · 提高
- [P3469 [POI 2008] BLO-Blockade](https://www.luogu.com.cn/problem/P3469) · 提高
- [P2860 [USACO06JAN] Redundant Paths G](https://www.luogu.com.cn/problem/P2860) · 提高
- [P2783 有机化学之神偶尔会做作弊](https://www.luogu.com.cn/problem/P2783) · 提高
- [P7924 「EVOI-RD2」旅行家](https://www.luogu.com.cn/problem/P7924) · 提高
- [P1173 [NOI2016] 网格](https://www.luogu.com.cn/problem/P1173) · 省选/NOI−
- [P2542 [AHOI2005] 航线规划](https://www.luogu.com.cn/problem/P2542) · 省选/NOI−
- [P4082 [USACO17DEC] Push a Box P](https://www.luogu.com.cn/problem/P4082) · 省选/NOI−
- [P4214 [CERC2015] Juice Junctions](https://www.luogu.com.cn/problem/P4214) · 省选/NOI−
- [P4606 [SDOI2018] 战略游戏](https://www.luogu.com.cn/problem/P4606) · 省选/NOI−
- [P6335 [COCI 2007/2008 #1] STAZA](https://www.luogu.com.cn/problem/P6335) · 省选/NOI−
- [P6618 岛屿 Island](https://www.luogu.com.cn/problem/P6618) · 省选/NOI−
- [P9760 [COCI 2022/2023 #3] Skrivača](https://www.luogu.com.cn/problem/P9760) · 省选/NOI−
- [P9829 [ICPC 2020 Shanghai R] Traveling Merchant](https://www.luogu.com.cn/problem/P9829) · 省选/NOI−
- [P10674 【MX-S1-T3】电动力学](https://www.luogu.com.cn/problem/P10674) · 省选/NOI−

**欧拉回路与欧拉路径**（10 题）

- [P3443 [POI 2006] LIS-The Postman](https://www.luogu.com.cn/problem/P3443) · 省选/NOI−
- [P3511 [POI 2010] MOS-Bridges](https://www.luogu.com.cn/problem/P3511) · 省选/NOI−
- [P7684 [CEOI 2005] Depot Rearrangement](https://www.luogu.com.cn/problem/P7684) · 省选/NOI−
- [P7816 「Stoi2029」以父之名](https://www.luogu.com.cn/problem/P7816) · 省选/NOI−
- [P8326 [COCI 2021/2022 #5] Fliper](https://www.luogu.com.cn/problem/P8326) · 省选/NOI−
- [P9153 「SvR-2」1+2=3（加强版）](https://www.luogu.com.cn/problem/P9153) · 省选/NOI−
- [P9731 [CEOI 2023] Balance](https://www.luogu.com.cn/problem/P9731) · 省选/NOI−
- [P9764 [ROIR 2021] 绳子 (Day 1)](https://www.luogu.com.cn/problem/P9764) · 省选/NOI−
- [P10873 [COTS 2022] 帽子 Šeširi](https://www.luogu.com.cn/problem/P10873) · 省选/NOI−
- [P13003 [GCJ 2022 Finals] Slide Parade](https://www.luogu.com.cn/problem/P13003) · 省选/NOI−

#### 网络流

**最大流：模板**（10 题）

- [P1263 [CEOI 2002] Royal guards](https://www.luogu.com.cn/problem/P1263) · 省选/NOI−
- [P1402 酒店之王](https://www.luogu.com.cn/problem/P1402) · 省选/NOI−
- [P1963 [NOI2009] 变换序列](https://www.luogu.com.cn/problem/P1963) · 省选/NOI−
- [P2172 [国家集训队] 部落战争](https://www.luogu.com.cn/problem/P2172) · 省选/NOI−
- [P2175 小Z的游戏分队](https://www.luogu.com.cn/problem/P2175) · 省选/NOI−
- [P2423 [HEOI2012] 朋友圈](https://www.luogu.com.cn/problem/P2423) · 省选/NOI−
- [P2445 [SDOI2005] 动物园](https://www.luogu.com.cn/problem/P2445) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P2764 最小路径覆盖问题](https://www.luogu.com.cn/problem/P2764) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−

**最大流：二分图匹配、上下界、多源汇、拆点**（10 题）

- [P1263 [CEOI 2002] Royal guards](https://www.luogu.com.cn/problem/P1263) · 省选/NOI−
- [P1402 酒店之王](https://www.luogu.com.cn/problem/P1402) · 省选/NOI−
- [P1963 [NOI2009] 变换序列](https://www.luogu.com.cn/problem/P1963) · 省选/NOI−
- [P2172 [国家集训队] 部落战争](https://www.luogu.com.cn/problem/P2172) · 省选/NOI−
- [P2175 小Z的游戏分队](https://www.luogu.com.cn/problem/P2175) · 省选/NOI−
- [P2423 [HEOI2012] 朋友圈](https://www.luogu.com.cn/problem/P2423) · 省选/NOI−
- [P2445 [SDOI2005] 动物园](https://www.luogu.com.cn/problem/P2445) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P2764 最小路径覆盖问题](https://www.luogu.com.cn/problem/P2764) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−

**最小割：模板与直接应用**（10 题）

- [P1361 小M的作物](https://www.luogu.com.cn/problem/P1361) · 提高+/省选−
- [P1646 [国家集训队] happiness](https://www.luogu.com.cn/problem/P1646) · 省选/NOI−
- [P1791 [国家集训队] 人员雇佣](https://www.luogu.com.cn/problem/P1791) · 省选/NOI−
- [P2046 [NOI2010] 海拔](https://www.luogu.com.cn/problem/P2046) · 省选/NOI−
- [P2762 太空飞行计划问题](https://www.luogu.com.cn/problem/P2762) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−
- [P2805 [NOI2009] 植物大战僵尸](https://www.luogu.com.cn/problem/P2805) · 省选/NOI−
- [P2944 [USACO09MAR] Earthquake Damage 2 G](https://www.luogu.com.cn/problem/P2944) · 省选/NOI−
- [P3227 [HNOI2013] 切糕](https://www.luogu.com.cn/problem/P3227) · 省选/NOI−
- [P3260 [JLOI2014] 镜面通道](https://www.luogu.com.cn/problem/P3260) · 省选/NOI−

**最小割：闭合图、密度子图、覆盖集、独立集**（10 题）

- [P1361 小M的作物](https://www.luogu.com.cn/problem/P1361) · 提高+/省选−
- [P1646 [国家集训队] happiness](https://www.luogu.com.cn/problem/P1646) · 省选/NOI−
- [P1791 [国家集训队] 人员雇佣](https://www.luogu.com.cn/problem/P1791) · 省选/NOI−
- [P2046 [NOI2010] 海拔](https://www.luogu.com.cn/problem/P2046) · 省选/NOI−
- [P2762 太空飞行计划问题](https://www.luogu.com.cn/problem/P2762) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−
- [P2805 [NOI2009] 植物大战僵尸](https://www.luogu.com.cn/problem/P2805) · 省选/NOI−
- [P2944 [USACO09MAR] Earthquake Damage 2 G](https://www.luogu.com.cn/problem/P2944) · 省选/NOI−
- [P3227 [HNOI2013] 切糕](https://www.luogu.com.cn/problem/P3227) · 省选/NOI−
- [P3260 [JLOI2014] 镜面通道](https://www.luogu.com.cn/problem/P3260) · 省选/NOI−

**费用流：模板与直接应用**（12 题）

- [P1006 [NOIP 2008 提高组] 传纸条](https://www.luogu.com.cn/problem/P1006) · 普及+/提高−
- [P2457 [SDOI2006] 仓库管理员的烦恼](https://www.luogu.com.cn/problem/P2457) · 提高
- [P3381 【模板】最小费用最大流](https://www.luogu.com.cn/problem/P3381) · 提高+/省选−
- [P1251 餐巾计划问题](https://www.luogu.com.cn/problem/P1251) · 省选/NOI−
- [P2045 方格取数加强版](https://www.luogu.com.cn/problem/P2045) · 省选/NOI−
- [P2050 [NOI2012] 美食节](https://www.luogu.com.cn/problem/P2050) · 省选/NOI−
- [P2053 [SCOI2007] 修车](https://www.luogu.com.cn/problem/P2053) · 省选/NOI−
- [P2223 [HNOI2001] 软件开发](https://www.luogu.com.cn/problem/P2223) · 省选/NOI−
- [P2469 [SDOI2010] 星际竞速](https://www.luogu.com.cn/problem/P2469) · 省选/NOI−
- [P2488 [SDOI2011] 工作安排](https://www.luogu.com.cn/problem/P2488) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P2770 航空路线问题](https://www.luogu.com.cn/problem/P2770) · 省选/NOI−

**费用流：最优匹配、最大权不相交路径、网格图、上下界**（10 题）

- [P2457 [SDOI2006] 仓库管理员的烦恼](https://www.luogu.com.cn/problem/P2457) · 提高
- [P1251 餐巾计划问题](https://www.luogu.com.cn/problem/P1251) · 省选/NOI−
- [P2045 方格取数加强版](https://www.luogu.com.cn/problem/P2045) · 省选/NOI−
- [P2050 [NOI2012] 美食节](https://www.luogu.com.cn/problem/P2050) · 省选/NOI−
- [P2053 [SCOI2007] 修车](https://www.luogu.com.cn/problem/P2053) · 省选/NOI−
- [P2223 [HNOI2001] 软件开发](https://www.luogu.com.cn/problem/P2223) · 省选/NOI−
- [P2469 [SDOI2010] 星际竞速](https://www.luogu.com.cn/problem/P2469) · 省选/NOI−
- [P2488 [SDOI2011] 工作安排](https://www.luogu.com.cn/problem/P2488) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−
- [P2770 航空路线问题](https://www.luogu.com.cn/problem/P2770) · 省选/NOI−

#### 图论其他专题

**2-SAT**（10 题）

- [P3209 [HNOI2010] 平面图判定](https://www.luogu.com.cn/problem/P3209) · 省选/NOI−
- [P4835 [JSOI2014] 学生选课](https://www.luogu.com.cn/problem/P4835) · 省选/NOI−
- [P5297 [北京省选集训2019] 完美塔防](https://www.luogu.com.cn/problem/P5297) · 省选/NOI−
- [P6378 [PA 2010] Riddle](https://www.luogu.com.cn/problem/P6378) · 省选/NOI−
- [P6898 [ICPC 2014 WF] Metal Processing Plant](https://www.luogu.com.cn/problem/P6898) · 省选/NOI−
- [P6965 [NEERC 2016] Binary Code](https://www.luogu.com.cn/problem/P6965) · 省选/NOI−
- [P7477 「C.E.L.U-02」划分可重集](https://www.luogu.com.cn/problem/P7477) · 省选/NOI−
- [P13173 [GCJ 2017 #2] Beaming With Joy](https://www.luogu.com.cn/problem/P13173) · 省选/NOI−
- [P13583 [NWRRC 2023] Colorful Village](https://www.luogu.com.cn/problem/P13583) · 省选/NOI−
- [P17588 UTVPI](https://www.luogu.com.cn/problem/P17588) · 省选/NOI−

**朱刘算法**（10 题）

- [P3209 [HNOI2010] 平面图判定](https://www.luogu.com.cn/problem/P3209) · 省选/NOI−
- [P4835 [JSOI2014] 学生选课](https://www.luogu.com.cn/problem/P4835) · 省选/NOI−
- [P5297 [北京省选集训2019] 完美塔防](https://www.luogu.com.cn/problem/P5297) · 省选/NOI−
- [P6378 [PA 2010] Riddle](https://www.luogu.com.cn/problem/P6378) · 省选/NOI−
- [P6898 [ICPC 2014 WF] Metal Processing Plant](https://www.luogu.com.cn/problem/P6898) · 省选/NOI−
- [P6965 [NEERC 2016] Binary Code](https://www.luogu.com.cn/problem/P6965) · 省选/NOI−
- [P7477 「C.E.L.U-02」划分可重集](https://www.luogu.com.cn/problem/P7477) · 省选/NOI−
- [P13173 [GCJ 2017 #2] Beaming With Joy](https://www.luogu.com.cn/problem/P13173) · 省选/NOI−
- [P13583 [NWRRC 2023] Colorful Village](https://www.luogu.com.cn/problem/P13583) · 省选/NOI−
- [P17588 UTVPI](https://www.luogu.com.cn/problem/P17588) · 省选/NOI−

**Prüfer 编码**（10 题）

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

### 4 数学知识（239 题）

#### 数论

**筛质数**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**分解质因数**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**约数个数与约数**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**欧拉函数**（10 题）

- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**快速幂**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**扩展欧几里得算法**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**同余**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**中国剩余定理 CRT**（10 题）

- [P1495 【模板】中国剩余定理（CRT）/ 曹冲养猪](https://www.luogu.com.cn/problem/P1495) · 提高
- [P1516 [ZJOI2002] 青蛙的约会](https://www.luogu.com.cn/problem/P1516) · 提高
- [P3868 [TJOI2009] 猜数字](https://www.luogu.com.cn/problem/P3868) · 提高
- [P4777 【模板】扩展中国剩余定理（EXCRT）](https://www.luogu.com.cn/problem/P4777) · 提高
- [P4861 按钮](https://www.luogu.com.cn/problem/P4861) · 提高
- [P8060 [POI 2003] Sums](https://www.luogu.com.cn/problem/P8060) · 提高
- [P8178 「EZEC-11」Sequence](https://www.luogu.com.cn/problem/P8178) · 提高
- [P8961 「WHOI-4」ggcd](https://www.luogu.com.cn/problem/P8961) · 提高
- [P13107 [GCJ 2019 #1A] Golf Gophers](https://www.luogu.com.cn/problem/P13107) · 提高
- [P17361 [ECNA 2024] Marching Orders](https://www.luogu.com.cn/problem/P17361) · 提高

**莫比乌斯反演**（10 题）

- [P3172 [CQOI2015] 选数](https://www.luogu.com.cn/problem/P3172) · 省选/NOI−
- [P3307 [SDOI2013] 项链](https://www.luogu.com.cn/problem/P3307) · 省选/NOI−
- [P3312 [SDOI2014] 数表](https://www.luogu.com.cn/problem/P3312) · 省选/NOI−
- [P3327 [SDOI2015] 约数个数和](https://www.luogu.com.cn/problem/P3327) · 省选/NOI−
- [P3700 [CQOI2017] 小 Q 的表格](https://www.luogu.com.cn/problem/P3700) · 省选/NOI−
- [P3768 简单的数学题](https://www.luogu.com.cn/problem/P3768) · 省选/NOI−
- [P3790 文艺数学题](https://www.luogu.com.cn/problem/P3790) · 省选/NOI−
- [P4152 [WC2014] 时空穿梭](https://www.luogu.com.cn/problem/P4152) · 省选/NOI−
- [P4318 完全平方数](https://www.luogu.com.cn/problem/P4318) · 省选/NOI−
- [P4449 于神之怒加强版](https://www.luogu.com.cn/problem/P4449) · 省选/NOI−

**积性函数**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高

**BSGS**（10 题）

- [P3306 [SDOI2013] 随机数生成器](https://www.luogu.com.cn/problem/P3306) · 提高+/省选−
- [P4195 【模板】扩展 BSGS / exBSGS](https://www.luogu.com.cn/problem/P4195) · 省选/NOI−
- [P6736 「Wdsr-2」白泽教育](https://www.luogu.com.cn/problem/P6736) · 省选/NOI−
- [P11175 【模板】基于值域预处理的快速离散对数](https://www.luogu.com.cn/problem/P11175) · 省选/NOI−
- [P12239 [蓝桥杯 2023 国 Java A] 游戏的得分](https://www.luogu.com.cn/problem/P12239) · 省选/NOI−
- [P12523 [Aboi Round 1] Nomad](https://www.luogu.com.cn/problem/P12523) · 省选/NOI−
- [P12694 BZOJ2219 数论之神](https://www.luogu.com.cn/problem/P12694) · 省选/NOI−
- [P5668 【模板】N 次剩余](https://www.luogu.com.cn/problem/P5668) · NOI/NOI+/CTSC
- [P6690 一次函数](https://www.luogu.com.cn/problem/P6690) · NOI/NOI+/CTSC
- [P12011 【MX-X10-T7】[LSOT-4] 春开，意遥遥。](https://www.luogu.com.cn/problem/P12011) · NOI/NOI+/CTSC

#### 线性代数与方程

**高斯消元**（12 题）

- [P3812 【模板】线性基](https://www.luogu.com.cn/problem/P3812) · 提高
- [P3389 【模板】高斯消元法](https://www.luogu.com.cn/problem/P3389) · 提高
- [P2011 计算电压](https://www.luogu.com.cn/problem/P2011) · 省选/NOI−
- [P2225 [HNOI2001] 棋盘变换](https://www.luogu.com.cn/problem/P2225) · 省选/NOI−
- [P2973 [USACO10HOL] Driving Out the Piggies G](https://www.luogu.com.cn/problem/P2973) · 省选/NOI−
- [P3164 [CQOI2014] 和谐矩阵](https://www.luogu.com.cn/problem/P3164) · 省选/NOI−
- [P3211 [HNOI2011] XOR和路径](https://www.luogu.com.cn/problem/P3211) · 省选/NOI−
- [P3232 [HNOI2013 / JSOI2013] 游走](https://www.luogu.com.cn/problem/P3232) · 省选/NOI−
- [P3265 [JLOI2015] 装备购买](https://www.luogu.com.cn/problem/P3265) · 省选/NOI−
- [P3429 [POI 2005] DWA-Two Parties](https://www.luogu.com.cn/problem/P3429) · 省选/NOI−
- [P4020 [CTSC2012] 电阻网络](https://www.luogu.com.cn/problem/P4020) · 省选/NOI−
- [P4111 [HEOI2015] 小 Z 的房间](https://www.luogu.com.cn/problem/P4111) · 省选/NOI−

**矩阵乘法**（14 题）

- [P2886 [USACO07NOV] Cow Relays G](https://www.luogu.com.cn/problem/P2886) · 普及+/提高−
- [P3390 【模板】矩阵快速幂](https://www.luogu.com.cn/problem/P3390) · 普及+/提高−
- [P1962 斐波那契数列](https://www.luogu.com.cn/problem/P1962) · 普及+/提高−
- [P4513 小白逛公园](https://www.luogu.com.cn/problem/P4513) · 提高
- [P1357 花园](https://www.luogu.com.cn/problem/P1357) · 提高
- [P1397 [NOI2013] 矩阵游戏](https://www.luogu.com.cn/problem/P1397) · 提高
- [P1707 刷题比赛](https://www.luogu.com.cn/problem/P1707) · 提高
- [P2461 [SDOI2008] 递归数列](https://www.luogu.com.cn/problem/P2461) · 提高
- [P2579 [ZJOI2005] 沼泽鳄鱼](https://www.luogu.com.cn/problem/P2579) · 提高
- [P3097 [USACO13DEC] Optimal Milking G](https://www.luogu.com.cn/problem/P3097) · 提高
- [P3216 [HNOI2011] 数学作业](https://www.luogu.com.cn/problem/P3216) · 提高
- [B3646 数列前缀和 3](https://www.luogu.com.cn/problem/B3646) · 提高
- [P3990 [SHOI2013] 超级跳马](https://www.luogu.com.cn/problem/P3990) · 提高
- [P4159 [SCOI2009] 迷路](https://www.luogu.com.cn/problem/P4159) · 提高

**线性基**（11 题）

- [P4570 [BJWC2011] 元素](https://www.luogu.com.cn/problem/P4570) · 提高+/省选−
- [P3292 [SCOI2016] 幸运数字](https://www.luogu.com.cn/problem/P3292) · 省选/NOI−
- [P3220 [HNOI2012] 与非](https://www.luogu.com.cn/problem/P3220) · 省选/NOI−
- [P3265 [JLOI2015] 装备购买](https://www.luogu.com.cn/problem/P3265) · 省选/NOI−
- [P3733 [HAOI2017] 八纵八横](https://www.luogu.com.cn/problem/P3733) · 省选/NOI−
- [P4151 [WC2011] 最大 XOR 和路径](https://www.luogu.com.cn/problem/P4151) · 省选/NOI−
- [P4869 albus就是要第一个出场](https://www.luogu.com.cn/problem/P4869) · 省选/NOI−
- [P5169 xtq 的异或和](https://www.luogu.com.cn/problem/P5169) · 省选/NOI−
- [P5556 圣剑护符](https://www.luogu.com.cn/problem/P5556) · 省选/NOI−
- [P7949 [✗✓OI R1] 左方之地](https://www.luogu.com.cn/problem/P7949) · 省选/NOI−
- [P9382 [THUPC 2023 决赛] Freshman Dream](https://www.luogu.com.cn/problem/P9382) · 省选/NOI−

#### 组合计数

**组合计数**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1450 [HAOI2008] 硬币购物](https://www.luogu.com.cn/problem/P1450) · 提高
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2167 [SDOI2009] Bill的挑战](https://www.luogu.com.cn/problem/P2167) · 提高
- [P2260 [清华集训 2012] 模积和](https://www.luogu.com.cn/problem/P2260) · 提高
- [P2332 [SCOI2006] 数字立方体](https://www.luogu.com.cn/problem/P2332) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2567 [SCOI2010] 幸运数字](https://www.luogu.com.cn/problem/P2567) · 提高
- [P2768 珍珠项链](https://www.luogu.com.cn/problem/P2768) · 提高

**容斥原理**（11 题）

- [P3197 [HNOI2008] 越狱](https://www.luogu.com.cn/problem/P3197) · 普及
- [P1450 [HAOI2008] 硬币购物](https://www.luogu.com.cn/problem/P1450) · 提高
- [P2167 [SDOI2009] Bill的挑战](https://www.luogu.com.cn/problem/P2167) · 提高
- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2260 [清华集训 2012] 模积和](https://www.luogu.com.cn/problem/P2260) · 提高
- [P2332 [SCOI2006] 数字立方体](https://www.luogu.com.cn/problem/P2332) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2567 [SCOI2010] 幸运数字](https://www.luogu.com.cn/problem/P2567) · 提高
- [P2768 珍珠项链](https://www.luogu.com.cn/problem/P2768) · 提高

**生成函数**（11 题）

- [P5020 [NOIP 2018 提高组] 货币系统](https://www.luogu.com.cn/problem/P5020) · 普及+/提高−
- [P2000 拯救世界](https://www.luogu.com.cn/problem/P2000) · 省选/NOI−
- [P2012 拯救世界2](https://www.luogu.com.cn/problem/P2012) · 省选/NOI−
- [P3978 [TJOI2015] 概率论](https://www.luogu.com.cn/problem/P3978) · 省选/NOI−
- [P4389 付公主的背包](https://www.luogu.com.cn/problem/P4389) · 省选/NOI−
- [P4451 [国家集训队] 整数的lqp拆分](https://www.luogu.com.cn/problem/P4451) · 省选/NOI−
- [P4463 [集训队互测 2012] calc](https://www.luogu.com.cn/problem/P4463) · 省选/NOI−
- [P4491 [HAOI2018] 染色](https://www.luogu.com.cn/problem/P4491) · 省选/NOI−
- [P4721 【模板】分治 FFT](https://www.luogu.com.cn/problem/P4721) · 省选/NOI−
- [P4831 Scarlet loves WenHuaKe](https://www.luogu.com.cn/problem/P4831) · 省选/NOI−
- [P4841 [集训队作业2013] 城市规划](https://www.luogu.com.cn/problem/P4841) · 省选/NOI−

**Burnside 引理与 Polya 定理**（10 题）

- [P3974 [TJOI2015] 组合数学](https://www.luogu.com.cn/problem/P3974) · 省选/NOI−
- [P8857 [POI 2000 R1 / POI 2002 R3] 滑雪者](https://www.luogu.com.cn/problem/P8857) · 省选/NOI−
- [P11665 [JOI 2025 Final] 只不过是长的领带 2 / Just Long Neckties 2](https://www.luogu.com.cn/problem/P11665) · 省选/NOI−
- [P13648 [NOISG 2016] Rock Climbing](https://www.luogu.com.cn/problem/P13648) · 省选/NOI−
- [P14394 [JOISC 2016] 俄罗斯套娃 / Matryoshka](https://www.luogu.com.cn/problem/P14394) · 省选/NOI−
- [P2183 [国家集训队] 礼物](https://www.luogu.com.cn/problem/P2183) · 省选/NOI−
- [P2284 [HNOI2003] 密室之门](https://www.luogu.com.cn/problem/P2284) · 省选/NOI−
- [P2480 [SDOI2010] 古代猪文](https://www.luogu.com.cn/problem/P2480) · 省选/NOI−
- [P3301 [SDOI2013] 方程](https://www.luogu.com.cn/problem/P3301) · 省选/NOI−
- [P4245 【模板】任意模数多项式乘法](https://www.luogu.com.cn/problem/P4245) · 省选/NOI−

**斯特林数**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1450 [HAOI2008] 硬币购物](https://www.luogu.com.cn/problem/P1450) · 提高
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2167 [SDOI2009] Bill的挑战](https://www.luogu.com.cn/problem/P2167) · 提高
- [P2260 [清华集训 2012] 模积和](https://www.luogu.com.cn/problem/P2260) · 提高
- [P2332 [SCOI2006] 数字立方体](https://www.luogu.com.cn/problem/P2332) · 提高
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高
- [P2567 [SCOI2010] 幸运数字](https://www.luogu.com.cn/problem/P2567) · 提高
- [P2768 珍珠项链](https://www.luogu.com.cn/problem/P2768) · 提高

#### 概率与博弈

**概率与数学期望**（14 题）

- [P4316 绿豆蛙的归宿](https://www.luogu.com.cn/problem/P4316) · 普及+/提高−
- [P2473 [SCOI2008] 奖励关](https://www.luogu.com.cn/problem/P2473) · 提高
- [P1654 OSU!](https://www.luogu.com.cn/problem/P1654) · 提高
- [P1850 [NOIP 2016 提高组] 换教室](https://www.luogu.com.cn/problem/P1850) · 提高
- [P2081 [NOI2012] 迷失游乐园](https://www.luogu.com.cn/problem/P2081) · 省选/NOI−
- [P3211 [HNOI2011] XOR和路径](https://www.luogu.com.cn/problem/P3211) · 省选/NOI−
- [P3232 [HNOI2013 / JSOI2013] 游走](https://www.luogu.com.cn/problem/P3232) · 省选/NOI−
- [P3239 [HNOI2015] 亚瑟王](https://www.luogu.com.cn/problem/P3239) · 省选/NOI−
- [P3317 [SDOI2014] 重建](https://www.luogu.com.cn/problem/P3317) · 省选/NOI−
- [P3343 [ZJOI2015] 地震后的幻想乡](https://www.luogu.com.cn/problem/P3343) · 省选/NOI−
- [P3412 仓鼠找sugar II](https://www.luogu.com.cn/problem/P3412) · 省选/NOI−
- [P3600 随机数生成器](https://www.luogu.com.cn/problem/P3600) · 省选/NOI−
- [P3750 [六省联考 2017] 分手是祝愿](https://www.luogu.com.cn/problem/P3750) · 省选/NOI−
- [P3830 [SHOI2012] 随机树](https://www.luogu.com.cn/problem/P3830) · 省选/NOI−

**简单博弈论**（14 题）

- [P1199 [NOIP 2010 普及组] 三国游戏](https://www.luogu.com.cn/problem/P1199) · 普及
- [P1430 序列取数](https://www.luogu.com.cn/problem/P1430) · 普及+/提高−
- [P2197 【模板】Nim 游戏](https://www.luogu.com.cn/problem/P2197) · 普及+/提高−
- [P2148 [SDOI2009] E&D](https://www.luogu.com.cn/problem/P2148) · 提高
- [P2964 [USACO09NOV] A Coin Game S](https://www.luogu.com.cn/problem/P2964) · 提高
- [P2975 [USACO10JAN] Taking Turns G](https://www.luogu.com.cn/problem/P2975) · 提高
- [P3024 [USACO11OPEN] Cow Checkers S](https://www.luogu.com.cn/problem/P3024) · 提高
- [P3480 [POI 2009] KAM-Pebbles](https://www.luogu.com.cn/problem/P3480) · 提高
- [P3633 [APIO2011] 猜单词](https://www.luogu.com.cn/problem/P3633) · 提高
- [P4096 [HEOI2013] Eden 的博弈树](https://www.luogu.com.cn/problem/P4096) · 提高
- [P4101 [HEOI2014] 人人尽说江南好](https://www.luogu.com.cn/problem/P4101) · 提高
- [P4279 [SHOI2008] 小约翰的游戏](https://www.luogu.com.cn/problem/P4279) · 提高
- [P5652 基础博弈练习题](https://www.luogu.com.cn/problem/P5652) · 提高
- [P4301 [CQOI2013] 新Nim游戏](https://www.luogu.com.cn/problem/P4301) · 提高+/省选−

#### 快速变换

**FFT**（12 题）

- [P3763 [TJOI2017] DNA](https://www.luogu.com.cn/problem/P3763) · 提高+/省选−
- [P1919 【模板】高精度乘法 / A*B Problem 升级版](https://www.luogu.com.cn/problem/P1919) · 省选/NOI−
- [P2000 拯救世界](https://www.luogu.com.cn/problem/P2000) · 省选/NOI−
- [P3321 [SDOI2015] 序列统计](https://www.luogu.com.cn/problem/P3321) · 省选/NOI−
- [P3338 [ZJOI2014] 力](https://www.luogu.com.cn/problem/P3338) · 省选/NOI−
- [P3723 [AHOI2017/HNOI2017] 礼物](https://www.luogu.com.cn/problem/P3723) · 省选/NOI−
- [P3803 【模板】多项式乘法（FFT）](https://www.luogu.com.cn/problem/P3803) · 省选/NOI−
- [P4091 [HEOI2016/TJOI2016] 求和](https://www.luogu.com.cn/problem/P4091) · 省选/NOI−
- [P4173 残缺的字符串](https://www.luogu.com.cn/problem/P4173) · 省选/NOI−
- [P4199 万径人踪灭](https://www.luogu.com.cn/problem/P4199) · 省选/NOI−
- [P4238 【模板】多项式乘法逆](https://www.luogu.com.cn/problem/P4238) · 省选/NOI−
- [P5432 A/B Problem（高精度除法Ⅱ）](https://www.luogu.com.cn/problem/P5432) · NOI/NOI+/CTSC

### 5 动态规划（244 题）

#### 核心方法

**状态表示与状态计算**（10 题）

- [B2105 矩阵乘法](https://www.luogu.com.cn/problem/B2105) · 普及−
- [B3662 [语言月赛202209] 山峰](https://www.luogu.com.cn/problem/B3662) · 普及−
- [B3672 [语言月赛202210] 图书新编](https://www.luogu.com.cn/problem/B3672) · 普及−
- [B3702 [语言月赛202301] 华小科的旅行开始了](https://www.luogu.com.cn/problem/B3702) · 普及−
- [B3708 [语言月赛 202302] 神树大人挥动魔杖](https://www.luogu.com.cn/problem/B3708) · 普及−
- [B3711 [语言月赛202302] 惊蛰](https://www.luogu.com.cn/problem/B3711) · 普及−
- [B3768 [语言月赛202305] 独行](https://www.luogu.com.cn/problem/B3768) · 普及−
- [B3798 [NICA #1] 梦熊培养计划](https://www.luogu.com.cn/problem/B3798) · 普及−
- [B3712 [语言月赛202302] 大碗宽面](https://www.luogu.com.cn/problem/B3712) · 普及
- [B3747 [语言月赛202304] 扶苏与 1](https://www.luogu.com.cn/problem/B3747) · 普及

**边界、初始化与答案表示**（10 题）

- [B2105 矩阵乘法](https://www.luogu.com.cn/problem/B2105) · 普及−
- [B3662 [语言月赛202209] 山峰](https://www.luogu.com.cn/problem/B3662) · 普及−
- [B3672 [语言月赛202210] 图书新编](https://www.luogu.com.cn/problem/B3672) · 普及−
- [B3702 [语言月赛202301] 华小科的旅行开始了](https://www.luogu.com.cn/problem/B3702) · 普及−
- [B3708 [语言月赛 202302] 神树大人挥动魔杖](https://www.luogu.com.cn/problem/B3708) · 普及−
- [B3711 [语言月赛202302] 惊蛰](https://www.luogu.com.cn/problem/B3711) · 普及−
- [B3768 [语言月赛202305] 独行](https://www.luogu.com.cn/problem/B3768) · 普及−
- [B3798 [NICA #1] 梦熊培养计划](https://www.luogu.com.cn/problem/B3798) · 普及−
- [B3712 [语言月赛202302] 大碗宽面](https://www.luogu.com.cn/problem/B3712) · 普及
- [B3747 [语言月赛202304] 扶苏与 1](https://www.luogu.com.cn/problem/B3747) · 普及

**DP 优化：滚动数组**（10 题）

- [B2105 矩阵乘法](https://www.luogu.com.cn/problem/B2105) · 普及−
- [B3662 [语言月赛202209] 山峰](https://www.luogu.com.cn/problem/B3662) · 普及−
- [B3672 [语言月赛202210] 图书新编](https://www.luogu.com.cn/problem/B3672) · 普及−
- [B3702 [语言月赛202301] 华小科的旅行开始了](https://www.luogu.com.cn/problem/B3702) · 普及−
- [B3708 [语言月赛 202302] 神树大人挥动魔杖](https://www.luogu.com.cn/problem/B3708) · 普及−
- [B3711 [语言月赛202302] 惊蛰](https://www.luogu.com.cn/problem/B3711) · 普及−
- [B3768 [语言月赛202305] 独行](https://www.luogu.com.cn/problem/B3768) · 普及−
- [B3798 [NICA #1] 梦熊培养计划](https://www.luogu.com.cn/problem/B3798) · 普及−
- [B3712 [语言月赛202302] 大碗宽面](https://www.luogu.com.cn/problem/B3712) · 普及
- [B3747 [语言月赛202304] 扶苏与 1](https://www.luogu.com.cn/problem/B3747) · 普及

**DP 优化：单调队列与斜率优化**（10 题）

- [P2300 合并神犇](https://www.luogu.com.cn/problem/P2300) · 省选/NOI−
- [P3084 [USACO13OPEN] Photo G](https://www.luogu.com.cn/problem/P3084) · 省选/NOI−
- [P3438 [POI 2006] ZAB-Frogs](https://www.luogu.com.cn/problem/P3438) · 省选/NOI−
- [P2877 [USACO07JAN] Cow School G](https://www.luogu.com.cn/problem/P2877) · 省选/NOI−
- [P3023 [USACO11OPEN] Soldering G](https://www.luogu.com.cn/problem/P3023) · 省选/NOI−
- [P3994 高速公路](https://www.luogu.com.cn/problem/P3994) · 省选/NOI−
- [P4027 [NOI2007] 货币兑换](https://www.luogu.com.cn/problem/P4027) · 省选/NOI−
- [P4056 [JSOI2009] 火星藏宝图](https://www.luogu.com.cn/problem/P4056) · 省选/NOI−
- [P4983 忘情](https://www.luogu.com.cn/problem/P4983) · 省选/NOI−
- [P5308 [COCI 2018/2019 #4] Akvizna](https://www.luogu.com.cn/problem/P5308) · 省选/NOI−

#### 基础模型

**数字三角形模型**（10 题）

- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1799 数列](https://www.luogu.com.cn/problem/P1799) · 普及+/提高−
- [P2365 [IOI 2002] 任务安排](https://www.luogu.com.cn/problem/P2365) · 普及+/提高−
- [P5124 [USACO18DEC] Teamwork G](https://www.luogu.com.cn/problem/P5124) · 普及+/提高−
- [P6390 [COCI 2007/2008 #4] POKLON](https://www.luogu.com.cn/problem/P6390) · 普及+/提高−
- [P10957 环路运输](https://www.luogu.com.cn/problem/P10957) · 普及+/提高−
- [P10964 Fence Obstacle Course](https://www.luogu.com.cn/problem/P10964) · 普及+/提高−
- [P12302 [ICPC 2023 WF] 时差](https://www.luogu.com.cn/problem/P12302) · 普及+/提高−
- [P12728 [KOI 2021 Round 2] 直升机着陆场](https://www.luogu.com.cn/problem/P12728) · 普及+/提高−

**最长上升子序列模型**（10 题）

- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1799 数列](https://www.luogu.com.cn/problem/P1799) · 普及+/提高−
- [P2365 [IOI 2002] 任务安排](https://www.luogu.com.cn/problem/P2365) · 普及+/提高−
- [P5124 [USACO18DEC] Teamwork G](https://www.luogu.com.cn/problem/P5124) · 普及+/提高−
- [P6390 [COCI 2007/2008 #4] POKLON](https://www.luogu.com.cn/problem/P6390) · 普及+/提高−
- [P10957 环路运输](https://www.luogu.com.cn/problem/P10957) · 普及+/提高−
- [P10964 Fence Obstacle Course](https://www.luogu.com.cn/problem/P10964) · 普及+/提高−
- [P12302 [ICPC 2023 WF] 时差](https://www.luogu.com.cn/problem/P12302) · 普及+/提高−
- [P12728 [KOI 2021 Round 2] 直升机着陆场](https://www.luogu.com.cn/problem/P12728) · 普及+/提高−

**背包问题**（10 题）

- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1799 数列](https://www.luogu.com.cn/problem/P1799) · 普及+/提高−
- [P2365 [IOI 2002] 任务安排](https://www.luogu.com.cn/problem/P2365) · 普及+/提高−
- [P5124 [USACO18DEC] Teamwork G](https://www.luogu.com.cn/problem/P5124) · 普及+/提高−
- [P6390 [COCI 2007/2008 #4] POKLON](https://www.luogu.com.cn/problem/P6390) · 普及+/提高−
- [P10957 环路运输](https://www.luogu.com.cn/problem/P10957) · 普及+/提高−
- [P10964 Fence Obstacle Course](https://www.luogu.com.cn/problem/P10964) · 普及+/提高−
- [P12302 [ICPC 2023 WF] 时差](https://www.luogu.com.cn/problem/P12302) · 普及+/提高−
- [P12728 [KOI 2021 Round 2] 直升机着陆场](https://www.luogu.com.cn/problem/P12728) · 普及+/提高−

**线性 DP**（13 题）

- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P2365 [IOI 2002] 任务安排](https://www.luogu.com.cn/problem/P2365) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1799 数列](https://www.luogu.com.cn/problem/P1799) · 普及+/提高−
- [P5124 [USACO18DEC] Teamwork G](https://www.luogu.com.cn/problem/P5124) · 普及+/提高−
- [P6390 [COCI 2007/2008 #4] POKLON](https://www.luogu.com.cn/problem/P6390) · 普及+/提高−
- [P10957 环路运输](https://www.luogu.com.cn/problem/P10957) · 普及+/提高−
- [P10964 Fence Obstacle Course](https://www.luogu.com.cn/problem/P10964) · 普及+/提高−
- [P12302 [ICPC 2023 WF] 时差](https://www.luogu.com.cn/problem/P12302) · 普及+/提高−
- [P12728 [KOI 2021 Round 2] 直升机着陆场](https://www.luogu.com.cn/problem/P12728) · 普及+/提高−
- [P10972 I-Country](https://www.luogu.com.cn/problem/P10972) · 提高

**区间 DP**（24 题）

- [P1435 [IOI 2000] 回文字串](https://www.luogu.com.cn/problem/P1435) · 普及
- [P1775 石子合并（弱化版）](https://www.luogu.com.cn/problem/P1775) · 普及
- [P1140 [ICPC 2001 Taejon R] 相似基因](https://www.luogu.com.cn/problem/P1140) · 普及
- [P1026 [NOIP 2001 提高组] 统计单词个数](https://www.luogu.com.cn/problem/P1026) · 普及+/提高−
- [P1063 [NOIP 2006 提高组] 能量项链](https://www.luogu.com.cn/problem/P1063) · 普及+/提高−
- [P1220 关路灯](https://www.luogu.com.cn/problem/P1220) · 普及+/提高−
- [P4302 [SCOI2003] 字符串折叠](https://www.luogu.com.cn/problem/P4302) · 普及+/提高−
- [P3205 [HNOI2010] 合唱队](https://www.luogu.com.cn/problem/P3205) · 普及+/提高−
- [P4290 [HAOI2008] 玩具取名](https://www.luogu.com.cn/problem/P4290) · 普及+/提高−
- [P4342 [IOI 1998] Polygon](https://www.luogu.com.cn/problem/P4342) · 普及+/提高−
- [P3146 [USACO16OPEN] 248 G](https://www.luogu.com.cn/problem/P3146) · 普及+/提高−
- [P10956 金字塔](https://www.luogu.com.cn/problem/P10956) · 普及+/提高−
- [P1040 [NOIP 2003 提高组] 加分二叉树](https://www.luogu.com.cn/problem/P1040) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [CF607B Zuma](https://www.luogu.com.cn/problem/CF607B) · 提高
- [P1389 一个关于序列的游戏](https://www.luogu.com.cn/problem/P1389) · 提高
- [P2217 [HAOI2007] 分割矩阵](https://www.luogu.com.cn/problem/P2217) · 提高
- [P2581 [ZJOI2005] Genotype](https://www.luogu.com.cn/problem/P2581) · 提高
- [P3102 [USACO14FEB] Secret Code S](https://www.luogu.com.cn/problem/P3102) · 提高
- [P4481 [BJWC2018] 序列合并](https://www.luogu.com.cn/problem/P4481) · 提高
- [P4539 [SCOI2006] zh_tree](https://www.luogu.com.cn/problem/P4539) · 提高
- [P4870 [BalticOI 2009] 甲虫 (Day1)](https://www.luogu.com.cn/problem/P4870) · 提高
- [P4170 [CQOI2007] 涂色](https://www.luogu.com.cn/problem/P4170) · 提高+/省选−
- [P7914 [CSP-S 2021] 括号序列](https://www.luogu.com.cn/problem/P7914) · 提高+/省选−

**计数类 DP**（10 题）

- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1136 迎接仪式](https://www.luogu.com.cn/problem/P1136) · 提高
- [P1174 打砖块](https://www.luogu.com.cn/problem/P1174) · 提高
- [P1896 [SCOI2005] 互不侵犯](https://www.luogu.com.cn/problem/P1896) · 提高
- [P2228 [HNOI2001] 洋洋吃蛋糕](https://www.luogu.com.cn/problem/P2228) · 提高
- [P2704 [NOI2001] 炮兵阵地](https://www.luogu.com.cn/problem/P2704) · 提高
- [P7171 [COCI 2020/2021 #3] Selotejp](https://www.luogu.com.cn/problem/P7171) · 提高
- [P12467 『FCRT / 1 - 4』Century](https://www.luogu.com.cn/problem/P12467) · 提高

**数位统计 DP**（10 题）

- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1136 迎接仪式](https://www.luogu.com.cn/problem/P1136) · 提高
- [P1174 打砖块](https://www.luogu.com.cn/problem/P1174) · 提高
- [P1896 [SCOI2005] 互不侵犯](https://www.luogu.com.cn/problem/P1896) · 提高
- [P2228 [HNOI2001] 洋洋吃蛋糕](https://www.luogu.com.cn/problem/P2228) · 提高
- [P2704 [NOI2001] 炮兵阵地](https://www.luogu.com.cn/problem/P2704) · 提高
- [P7171 [COCI 2020/2021 #3] Selotejp](https://www.luogu.com.cn/problem/P7171) · 提高
- [P12467 『FCRT / 1 - 4』Century](https://www.luogu.com.cn/problem/P12467) · 提高

**状态压缩 DP**（10 题）

- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1136 迎接仪式](https://www.luogu.com.cn/problem/P1136) · 提高
- [P1174 打砖块](https://www.luogu.com.cn/problem/P1174) · 提高
- [P1896 [SCOI2005] 互不侵犯](https://www.luogu.com.cn/problem/P1896) · 提高
- [P2228 [HNOI2001] 洋洋吃蛋糕](https://www.luogu.com.cn/problem/P2228) · 提高
- [P2704 [NOI2001] 炮兵阵地](https://www.luogu.com.cn/problem/P2704) · 提高
- [P7171 [COCI 2020/2021 #3] Selotejp](https://www.luogu.com.cn/problem/P7171) · 提高
- [P12467 『FCRT / 1 - 4』Century](https://www.luogu.com.cn/problem/P12467) · 提高

**树形 DP**（24 题）

- [P1364 医院设置](https://www.luogu.com.cn/problem/P1364) · 普及
- [P1352 没有上司的舞会](https://www.luogu.com.cn/problem/P1352) · 普及
- [P2016 [SEERC 2000] 战略游戏](https://www.luogu.com.cn/problem/P2016) · 普及
- [P1122 最大子树和](https://www.luogu.com.cn/problem/P1122) · 普及
- [P2700 逐个击破](https://www.luogu.com.cn/problem/P2700) · 普及+/提高−
- [P1064 [NOIP 2006 提高组] 金明的预算方案](https://www.luogu.com.cn/problem/P1064) · 普及+/提高−
- [P2014 [CTSC1997] 选课](https://www.luogu.com.cn/problem/P2014) · 普及+/提高−
- [P2015 二叉苹果树](https://www.luogu.com.cn/problem/P2015) · 普及+/提高−
- [P2899 [USACO08JAN] Cell Phone Network G](https://www.luogu.com.cn/problem/P2899) · 普及+/提高−
- [P3174 [HAOI2009] 毛毛虫](https://www.luogu.com.cn/problem/P3174) · 普及+/提高−
- [P2585 [ZJOI2006] 三色二叉树](https://www.luogu.com.cn/problem/P2585) · 普及+/提高−
- [P1273 [CHCI 2002 Final Exam #2] 有线电视网](https://www.luogu.com.cn/problem/P1273) · 普及+/提高−
- [P2986 [USACO10MAR] Great Cow Gathering G](https://www.luogu.com.cn/problem/P2986) · 普及+/提高−
- [P3629 [APIO2010] 巡逻](https://www.luogu.com.cn/problem/P3629) · 提高
- [P2279 [HNOI2003] 消防局的设立](https://www.luogu.com.cn/problem/P2279) · 提高
- [P1269 信号放大器](https://www.luogu.com.cn/problem/P1269) · 提高
- [P1270 “访问”美术馆](https://www.luogu.com.cn/problem/P1270) · 提高
- [P1272 [USACO02FEB] 重建道路](https://www.luogu.com.cn/problem/P1272) · 提高
- [P1453 城市环路](https://www.luogu.com.cn/problem/P1453) · 提高
- [P1543 [POI 2004] SZP](https://www.luogu.com.cn/problem/P1543) · 提高
- [P1642 规划](https://www.luogu.com.cn/problem/P1642) · 提高
- [P2515 [HAOI2010] 软件安装](https://www.luogu.com.cn/problem/P2515) · 提高
- [P2606 [ZJOI2010] 排列计数](https://www.luogu.com.cn/problem/P2606) · 提高
- [P2607 [ZJOI2008] 骑士](https://www.luogu.com.cn/problem/P2607) · 提高

**记忆化搜索**（21 题）

- [P1464 [PacNW 1999] Function](https://www.luogu.com.cn/problem/P1464) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1434 [SHOI2002] 滑雪](https://www.luogu.com.cn/problem/P1434) · 普及
- [P1189 [COI 2001] SEARCH](https://www.luogu.com.cn/problem/P1189) · 普及
- [P1466 [USACO2.2] 集合 Subset Sums](https://www.luogu.com.cn/problem/P1466) · 普及
- [P1544 三倍经验](https://www.luogu.com.cn/problem/P1544) · 普及
- [P1854 [IOI 1999] 花店橱窗布置](https://www.luogu.com.cn/problem/P1854) · 普及
- [P2657 [SCOI2009] windy 数](https://www.luogu.com.cn/problem/P2657) · 普及
- [P1156 [USACO01OPEN] 垃圾陷阱](https://www.luogu.com.cn/problem/P1156) · 普及+/提高−
- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1278 [COI 2001] 单词游戏](https://www.luogu.com.cn/problem/P1278) · 普及+/提高−
- [P1470 [IOI 1996 / USACO2.3] 最长前缀 Longest Prefix](https://www.luogu.com.cn/problem/P1470) · 普及+/提高−
- [P1512 [ICPC 2001 Taejon R] 伊甸园日历游戏](https://www.luogu.com.cn/problem/P1512) · 普及+/提高−
- [P1622 释放囚犯](https://www.luogu.com.cn/problem/P1622) · 普及+/提高−
- [P1685 游览](https://www.luogu.com.cn/problem/P1685) · 普及+/提高−
- [P1880 [NOI1995] 石子合并](https://www.luogu.com.cn/problem/P1880) · 普及+/提高−
- [P2226 [HNOI2001] 遥控赛车比赛](https://www.luogu.com.cn/problem/P2226) · 普及+/提高−
- [P2536 [AHOI2005] 病毒检测](https://www.luogu.com.cn/problem/P2536) · 普及+/提高−
- [P2704 [NOI2001] 炮兵阵地](https://www.luogu.com.cn/problem/P2704) · 提高
- [P4363 [九省联考 2018] 一双木棋 chess](https://www.luogu.com.cn/problem/P4363) · 提高+/省选−

#### 状态与优化专题

**状态机模型**（10 题）

- [P2491 [SDOI2011] 消防](https://www.luogu.com.cn/problem/P2491) · 提高+/省选−
- [P3195 [HNOI2008] 玩具装箱](https://www.luogu.com.cn/problem/P3195) · 提高+/省选−
- [P2300 合并神犇](https://www.luogu.com.cn/problem/P2300) · 省选/NOI−
- [P3084 [USACO13OPEN] Photo G](https://www.luogu.com.cn/problem/P3084) · 省选/NOI−
- [P3438 [POI 2006] ZAB-Frogs](https://www.luogu.com.cn/problem/P3438) · 省选/NOI−
- [P2917 [USACO08NOV] Toys G](https://www.luogu.com.cn/problem/P2917) · 省选/NOI−
- [P3042 [USACO12JAN] Cow Run G](https://www.luogu.com.cn/problem/P3042) · 省选/NOI−
- [P3228 [HNOI2013] 数列](https://www.luogu.com.cn/problem/P3228) · 省选/NOI−
- [P3341 [ZJOI2014] 消棋子](https://www.luogu.com.cn/problem/P3341) · 省选/NOI−
- [P3229 [HNOI2013] 旅行](https://www.luogu.com.cn/problem/P3229) · NOI/NOI+/CTSC

**单调队列优化 DP**（10 题）

- [P2491 [SDOI2011] 消防](https://www.luogu.com.cn/problem/P2491) · 提高+/省选−
- [P3195 [HNOI2008] 玩具装箱](https://www.luogu.com.cn/problem/P3195) · 提高+/省选−
- [P2300 合并神犇](https://www.luogu.com.cn/problem/P2300) · 省选/NOI−
- [P3084 [USACO13OPEN] Photo G](https://www.luogu.com.cn/problem/P3084) · 省选/NOI−
- [P3438 [POI 2006] ZAB-Frogs](https://www.luogu.com.cn/problem/P3438) · 省选/NOI−
- [P2917 [USACO08NOV] Toys G](https://www.luogu.com.cn/problem/P2917) · 省选/NOI−
- [P3042 [USACO12JAN] Cow Run G](https://www.luogu.com.cn/problem/P3042) · 省选/NOI−
- [P3228 [HNOI2013] 数列](https://www.luogu.com.cn/problem/P3228) · 省选/NOI−
- [P3341 [ZJOI2014] 消棋子](https://www.luogu.com.cn/problem/P3341) · 省选/NOI−
- [P3229 [HNOI2013] 旅行](https://www.luogu.com.cn/problem/P3229) · NOI/NOI+/CTSC

**斜率优化 DP**（10 题）

- [P2877 [USACO07JAN] Cow School G](https://www.luogu.com.cn/problem/P2877) · 省选/NOI−
- [P3023 [USACO11OPEN] Soldering G](https://www.luogu.com.cn/problem/P3023) · 省选/NOI−
- [P3438 [POI 2006] ZAB-Frogs](https://www.luogu.com.cn/problem/P3438) · 省选/NOI−
- [P3994 高速公路](https://www.luogu.com.cn/problem/P3994) · 省选/NOI−
- [P4027 [NOI2007] 货币兑换](https://www.luogu.com.cn/problem/P4027) · 省选/NOI−
- [P4056 [JSOI2009] 火星藏宝图](https://www.luogu.com.cn/problem/P4056) · 省选/NOI−
- [P4983 忘情](https://www.luogu.com.cn/problem/P4983) · 省选/NOI−
- [P5308 [COCI 2018/2019 #4] Akvizna](https://www.luogu.com.cn/problem/P5308) · 省选/NOI−
- [P5468 [NOI2019] 回家路线](https://www.luogu.com.cn/problem/P5468) · 省选/NOI−
- [P5504 [JSOI2011] 柠檬](https://www.luogu.com.cn/problem/P5504) · 省选/NOI−

#### 进阶模型

**基环树 DP**（11 题）

- [P2515 [HAOI2010] 软件安装](https://www.luogu.com.cn/problem/P2515) · 提高
- [P2081 [NOI2012] 迷失游乐园](https://www.luogu.com.cn/problem/P2081) · 省选/NOI−
- [P2454 [SCOI2008] 城堡 - 数据加强版](https://www.luogu.com.cn/problem/P2454) · 省选/NOI−
- [P3472 [POI 2008] MAF-Mafia](https://www.luogu.com.cn/problem/P3472) · 省选/NOI−
- [P3673 小清新计数题](https://www.luogu.com.cn/problem/P3673) · 省选/NOI−
- [P4410 [HNOI2009] 无归岛](https://www.luogu.com.cn/problem/P4410) · 省选/NOI−
- [P5049 [NOIP 2018 提高组] 旅行 加强版](https://www.luogu.com.cn/problem/P5049) · 省选/NOI−
- [P7563 [JOISC 2021] 最悪の記者 4 (Worst Reporter 4) (Day4)](https://www.luogu.com.cn/problem/P7563) · 省选/NOI−
- [P7929 [COCI 2021/2022 #1] Logičari](https://www.luogu.com.cn/problem/P7929) · 省选/NOI−
- [P8288 「DAOI R1」Fireworks](https://www.luogu.com.cn/problem/P8288) · 省选/NOI−
- [P8439 Altale (Fan-made FTR 7)](https://www.luogu.com.cn/problem/P8439) · 省选/NOI−

**四边形不等式优化**（11 题）

- [P1880 [NOI1995] 石子合并](https://www.luogu.com.cn/problem/P1880) · 普及+/提高−
- [P1912 [NOI2009] 诗人小G](https://www.luogu.com.cn/problem/P1912) · 省选/NOI−
- [P3515 [POI 2011] Lightning Conductor](https://www.luogu.com.cn/problem/P3515) · 省选/NOI−
- [P4767 [IOI 2000] 邮局 加强版](https://www.luogu.com.cn/problem/P4767) · 省选/NOI−
- [P4983 忘情](https://www.luogu.com.cn/problem/P4983) · 省选/NOI−
- [P5503 [JSOI2016] 灯塔](https://www.luogu.com.cn/problem/P5503) · 省选/NOI−
- [P6173 [USACO16FEB] Circular Barn P](https://www.luogu.com.cn/problem/P6173) · 省选/NOI−
- [P6918 [ICPC 2016 WF] Branch Assignment](https://www.luogu.com.cn/problem/P6918) · 省选/NOI−
- [P7998 [WFOI - 01] 猜数（guess）](https://www.luogu.com.cn/problem/P7998) · 省选/NOI−
- [P10538 [APIO2024] 星际列车](https://www.luogu.com.cn/problem/P10538) · 省选/NOI−
- [P10769 「CROI · R2」公交接驳](https://www.luogu.com.cn/problem/P10769) · 省选/NOI−

**插头 DP**（10 题）

- [P1924 贴海报](https://www.luogu.com.cn/problem/P1924) · 省选/NOI−
- [P3886 [JLOI2009] 神秘的生物](https://www.luogu.com.cn/problem/P3886) · 省选/NOI−
- [P4262 [Code+#3] 白金元首与莫斯科](https://www.luogu.com.cn/problem/P4262) · 省选/NOI−
- [P5074 Eat the Trees](https://www.luogu.com.cn/problem/P5074) · 省选/NOI−
- [P6407 [SDOI2012] 棋盘覆盖](https://www.luogu.com.cn/problem/P6407) · 省选/NOI−
- [P7689 [CEOI 2002] Bugs Integrated,Inc.](https://www.luogu.com.cn/problem/P7689) · 省选/NOI−
- [P9237 [蓝桥杯 2023 省 A] 像素放置](https://www.luogu.com.cn/problem/P9237) · 省选/NOI−
- [P17429 [ICPC 2018 Xuzhou R] Rikka with Grid Graphs](https://www.luogu.com.cn/problem/P17429) · 省选/NOI−
- [P4590 [TJOI2018] 游园会](https://www.luogu.com.cn/problem/P4590) · 省选/NOI−
- [P8352 [SDOI/SXOI2022] 小 N 的独立集](https://www.luogu.com.cn/problem/P8352) · 省选/NOI−

### 6 贪心（67 题）

**贪心策略与正确性证明**（30 题）

- [P2240 【深基12.例1】部分背包问题](https://www.luogu.com.cn/problem/P2240) · 普及−
- [P1208 [USACO1.3] 混合牛奶 Mixing Milk](https://www.luogu.com.cn/problem/P1208) · 普及−
- [P1031 [NOIP 2002 提高组] 均分纸牌](https://www.luogu.com.cn/problem/P1031) · 普及−
- [P5639 【CSGRound2】守序者的尊严](https://www.luogu.com.cn/problem/P5639) · 普及−
- [P6771 [USACO05MAR] Space Elevator 太空电梯](https://www.luogu.com.cn/problem/P6771) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1090 [NOIP 2004 提高组] 合并果子](https://www.luogu.com.cn/problem/P1090) · 普及
- [P1842 [USACO05NOV] 奶牛玩杂技](https://www.luogu.com.cn/problem/P1842) · 普及
- [P1007 独木桥](https://www.luogu.com.cn/problem/P1007) · 普及
- [P2630 图像变换](https://www.luogu.com.cn/problem/P2630) · 普及
- [P3915 树的分解](https://www.luogu.com.cn/problem/P3915) · 普及
- [P1686 挑战](https://www.luogu.com.cn/problem/P1686) · 普及+/提高−
- [P1315 [NOIP 2011 提高组] 观光公交](https://www.luogu.com.cn/problem/P1315) · 提高
- [P7366 [CTSC2002] 月亮森林](https://www.luogu.com.cn/problem/P7366) · 提高
- [P2168 [NOI2015] 荷马史诗](https://www.luogu.com.cn/problem/P2168) · 提高
- [P3147 [USACO16OPEN] 262144 P](https://www.luogu.com.cn/problem/P3147) · 提高
- [P10971 Cookies](https://www.luogu.com.cn/problem/P10971) · 提高
- [CF1209E2 Rotate Columns (hard version)](https://www.luogu.com.cn/problem/CF1209E2) · 提高+/省选−
- [P3615 [JOISC 2016] 如厕计划 / Toilets](https://www.luogu.com.cn/problem/P3615) · 提高+/省选−
- [P4331 [BalticOI 2004] Sequence (Day1)](https://www.luogu.com.cn/problem/P4331) · 省选/NOI−
- [P4511 [CTSC2015] 日程管理](https://www.luogu.com.cn/problem/P4511) · 省选/NOI−
- [P4577 [FJOI2018] 领导集团问题](https://www.luogu.com.cn/problem/P4577) · 省选/NOI−
- [P4597 序列 sequence](https://www.luogu.com.cn/problem/P4597) · 省选/NOI−
- [P4694 [PA 2013] Raper](https://www.luogu.com.cn/problem/P4694) · 省选/NOI−
- [P4765 [CERC2014] The Imp](https://www.luogu.com.cn/problem/P4765) · 省选/NOI−
- [P5633 最小度限制生成树](https://www.luogu.com.cn/problem/P5633) · 省选/NOI−
- [P6847 [CEOI 2019] Magic Tree](https://www.luogu.com.cn/problem/P6847) · 省选/NOI−
- [P7219 [JOISC 2020] 星座 3](https://www.luogu.com.cn/problem/P7219) · 省选/NOI−
- [P10046 [CCPC 2023 北京市赛] 哈密顿](https://www.luogu.com.cn/problem/P10046) · 省选/NOI−
- [P9499 「RiOI-2」change](https://www.luogu.com.cn/problem/P9499) · NOI/NOI+/CTSC

**排序贪心、区间贪心**（10 题）

- [P4331 [BalticOI 2004] Sequence (Day1)](https://www.luogu.com.cn/problem/P4331) · 省选/NOI−
- [P4511 [CTSC2015] 日程管理](https://www.luogu.com.cn/problem/P4511) · 省选/NOI−
- [P4577 [FJOI2018] 领导集团问题](https://www.luogu.com.cn/problem/P4577) · 省选/NOI−
- [P4597 序列 sequence](https://www.luogu.com.cn/problem/P4597) · 省选/NOI−
- [P4694 [PA 2013] Raper](https://www.luogu.com.cn/problem/P4694) · 省选/NOI−
- [P4765 [CERC2014] The Imp](https://www.luogu.com.cn/problem/P4765) · 省选/NOI−
- [P5633 最小度限制生成树](https://www.luogu.com.cn/problem/P5633) · 省选/NOI−
- [P6847 [CEOI 2019] Magic Tree](https://www.luogu.com.cn/problem/P6847) · 省选/NOI−
- [P7219 [JOISC 2020] 星座 3](https://www.luogu.com.cn/problem/P7219) · 省选/NOI−
- [P10046 [CCPC 2023 北京市赛] 哈密顿](https://www.luogu.com.cn/problem/P10046) · 省选/NOI−

**哈夫曼类问题**（10 题）

- [P4331 [BalticOI 2004] Sequence (Day1)](https://www.luogu.com.cn/problem/P4331) · 省选/NOI−
- [P4511 [CTSC2015] 日程管理](https://www.luogu.com.cn/problem/P4511) · 省选/NOI−
- [P4577 [FJOI2018] 领导集团问题](https://www.luogu.com.cn/problem/P4577) · 省选/NOI−
- [P4597 序列 sequence](https://www.luogu.com.cn/problem/P4597) · 省选/NOI−
- [P4694 [PA 2013] Raper](https://www.luogu.com.cn/problem/P4694) · 省选/NOI−
- [P4765 [CERC2014] The Imp](https://www.luogu.com.cn/problem/P4765) · 省选/NOI−
- [P5633 最小度限制生成树](https://www.luogu.com.cn/problem/P5633) · 省选/NOI−
- [P6847 [CEOI 2019] Magic Tree](https://www.luogu.com.cn/problem/P6847) · 省选/NOI−
- [P7219 [JOISC 2020] 星座 3](https://www.luogu.com.cn/problem/P7219) · 省选/NOI−
- [P10046 [CCPC 2023 北京市赛] 哈密顿](https://www.luogu.com.cn/problem/P10046) · 省选/NOI−

**反悔贪心等扩展模型**（17 题）

- [P1016 [NOIP 1999 普及组/提高组] 旅行家的预算](https://www.luogu.com.cn/problem/P1016) · 普及
- [P2949 [USACO09OPEN] Work Scheduling G](https://www.luogu.com.cn/problem/P2949) · 普及
- [P2107 小 Z 的 AK 计划](https://www.luogu.com.cn/problem/P2107) · 普及+/提高−
- [P4053 [JSOI2007] 建筑抢修](https://www.luogu.com.cn/problem/P4053) · 提高
- [CF865D Buy Low Sell High](https://www.luogu.com.cn/problem/CF865D) · 提高
- [P3620 [APIO/CTSC2007] 数据备份](https://www.luogu.com.cn/problem/P3620) · 提高+/省选−
- [CF436E Cardboard Box](https://www.luogu.com.cn/problem/CF436E) · 省选/NOI−
- [P4331 [BalticOI 2004] Sequence (Day1)](https://www.luogu.com.cn/problem/P4331) · 省选/NOI−
- [P4511 [CTSC2015] 日程管理](https://www.luogu.com.cn/problem/P4511) · 省选/NOI−
- [P4577 [FJOI2018] 领导集团问题](https://www.luogu.com.cn/problem/P4577) · 省选/NOI−
- [P4597 序列 sequence](https://www.luogu.com.cn/problem/P4597) · 省选/NOI−
- [P4694 [PA 2013] Raper](https://www.luogu.com.cn/problem/P4694) · 省选/NOI−
- [P4765 [CERC2014] The Imp](https://www.luogu.com.cn/problem/P4765) · 省选/NOI−
- [P5633 最小度限制生成树](https://www.luogu.com.cn/problem/P5633) · 省选/NOI−
- [P6847 [CEOI 2019] Magic Tree](https://www.luogu.com.cn/problem/P6847) · 省选/NOI−
- [P7219 [JOISC 2020] 星座 3](https://www.luogu.com.cn/problem/P7219) · 省选/NOI−
- [P10046 [CCPC 2023 北京市赛] 哈密顿](https://www.luogu.com.cn/problem/P10046) · 省选/NOI−

### 7 计算几何（108 题）

**二维计算几何基础**（10 题）

- [P1337 [JSOI2004] 平衡点 / 吊打XXX](https://www.luogu.com.cn/problem/P1337) · 提高
- [P1429 平面最近点对（加强版）](https://www.luogu.com.cn/problem/P1429) · 提高
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P1863 独眼兔](https://www.luogu.com.cn/problem/P1863) · 提高
- [P2116 [NEERC 2001] 城墙](https://www.luogu.com.cn/problem/P2116) · 提高
- [P2589 [ZJOI2006] 碗的叠放](https://www.luogu.com.cn/problem/P2589) · 提高
- [P2742 【模板】二维凸包 / [USACO5.1] 圈奶牛Fencing the Cows](https://www.luogu.com.cn/problem/P2742) · 提高
- [P2924 [USACO08DEC] Largest Fence G](https://www.luogu.com.cn/problem/P2924) · 提高
- [P2992 [USACO10OPEN] Triangle Counting G](https://www.luogu.com.cn/problem/P2992) · 提高
- [P3194 [HNOI2008] 水平可见直线](https://www.luogu.com.cn/problem/P3194) · 提高

**二维凸包**（10 题）

- [P1452 [USACO03FALL] Beauty Contest G](https://www.luogu.com.cn/problem/P1452) · 省选/NOI−
- [P2287 [HNOI2004] 最佳包裹](https://www.luogu.com.cn/problem/P2287) · 省选/NOI−
- [P2521 [HAOI2011] 防线修建](https://www.luogu.com.cn/problem/P2521) · 省选/NOI−
- [P3122 [USACO15FEB] Fencing the Herd G](https://www.luogu.com.cn/problem/P3122) · 省选/NOI−
- [P3187 [HNOI2007] 最小矩形覆盖](https://www.luogu.com.cn/problem/P3187) · 省选/NOI−
- [P3222 [HNOI2012] 射箭](https://www.luogu.com.cn/problem/P3222) · 省选/NOI−
- [P3291 [SCOI2016] 妖怪](https://www.luogu.com.cn/problem/P3291) · 省选/NOI−
- [P3299 [SDOI2013] 保护出题人](https://www.luogu.com.cn/problem/P3299) · 省选/NOI−
- [P3309 [SDOI2014] 向量集](https://www.luogu.com.cn/problem/P3309) · 省选/NOI−
- [P3442 [POI 2006] NAJ-The Invasion](https://www.luogu.com.cn/problem/P3442) · 省选/NOI−

**半平面交**（10 题）

- [P2600 [ZJOI2008] 瞭望塔](https://www.luogu.com.cn/problem/P2600) · 省选/NOI−
- [P3222 [HNOI2012] 射箭](https://www.luogu.com.cn/problem/P3222) · 省选/NOI−
- [P3256 [JLOI2013] 赛车](https://www.luogu.com.cn/problem/P3256) · 省选/NOI−
- [P3493 [POI 2009] WSP-Island](https://www.luogu.com.cn/problem/P3493) · 省选/NOI−
- [P4196 【模板】半平面交 / [CQOI2006] 凸多边形](https://www.luogu.com.cn/problem/P4196) · 省选/NOI−
- [P5928 [清华集训 2014] 文学](https://www.luogu.com.cn/problem/P5928) · 省选/NOI−
- [P7397 雨水收集系统（2021 CoE-I E）](https://www.luogu.com.cn/problem/P7397) · 省选/NOI−
- [P11264 [COTS 2018] 逃遁 Bijeg](https://www.luogu.com.cn/problem/P11264) · 省选/NOI−
- [P3297 [SDOI2013] 逃考](https://www.luogu.com.cn/problem/P3297) · NOI/NOI+/CTSC
- [P4250 [SCOI2015] 小凸想跑步](https://www.luogu.com.cn/problem/P4250) · NOI/NOI+/CTSC

**最小圆覆盖**（10 题）

- [P1337 [JSOI2004] 平衡点 / 吊打XXX](https://www.luogu.com.cn/problem/P1337) · 提高
- [P1429 平面最近点对（加强版）](https://www.luogu.com.cn/problem/P1429) · 提高
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P1863 独眼兔](https://www.luogu.com.cn/problem/P1863) · 提高
- [P2116 [NEERC 2001] 城墙](https://www.luogu.com.cn/problem/P2116) · 提高
- [P2589 [ZJOI2006] 碗的叠放](https://www.luogu.com.cn/problem/P2589) · 提高
- [P2742 【模板】二维凸包 / [USACO5.1] 圈奶牛Fencing the Cows](https://www.luogu.com.cn/problem/P2742) · 提高
- [P2924 [USACO08DEC] Largest Fence G](https://www.luogu.com.cn/problem/P2924) · 提高
- [P2992 [USACO10OPEN] Triangle Counting G](https://www.luogu.com.cn/problem/P2992) · 提高
- [P3194 [HNOI2008] 水平可见直线](https://www.luogu.com.cn/problem/P3194) · 提高

**三维计算几何基础**（10 题）

- [P1452 [USACO03FALL] Beauty Contest G](https://www.luogu.com.cn/problem/P1452) · 省选/NOI−
- [P2287 [HNOI2004] 最佳包裹](https://www.luogu.com.cn/problem/P2287) · 省选/NOI−
- [P15104 [ICPC 2025 LAC] Just Look Up](https://www.luogu.com.cn/problem/P15104) · 省选/NOI−
- [P1222 三角形](https://www.luogu.com.cn/problem/P1222) · 省选/NOI−
- [P1691 [ICPC 2016 WF] Oil](https://www.luogu.com.cn/problem/P1691) · 省选/NOI−
- [P1742 最小圆覆盖](https://www.luogu.com.cn/problem/P1742) · 省选/NOI−
- [P1995 [NOI2011] 智能车比赛](https://www.luogu.com.cn/problem/P1995) · 省选/NOI−
- [P2333 [SCOI2006] 一孔之见](https://www.luogu.com.cn/problem/P2333) · 省选/NOI−
- [P2510 [HAOI2008] 下落的圆盘](https://www.luogu.com.cn/problem/P2510) · 省选/NOI−
- [P2533 [AHOI2012] 信号塔](https://www.luogu.com.cn/problem/P2533) · 省选/NOI−

**三维凸包**（10 题）

- [P1452 [USACO03FALL] Beauty Contest G](https://www.luogu.com.cn/problem/P1452) · 省选/NOI−
- [P2287 [HNOI2004] 最佳包裹](https://www.luogu.com.cn/problem/P2287) · 省选/NOI−
- [P2521 [HAOI2011] 防线修建](https://www.luogu.com.cn/problem/P2521) · 省选/NOI−
- [P3122 [USACO15FEB] Fencing the Herd G](https://www.luogu.com.cn/problem/P3122) · 省选/NOI−
- [P3187 [HNOI2007] 最小矩形覆盖](https://www.luogu.com.cn/problem/P3187) · 省选/NOI−
- [P3222 [HNOI2012] 射箭](https://www.luogu.com.cn/problem/P3222) · 省选/NOI−
- [P3291 [SCOI2016] 妖怪](https://www.luogu.com.cn/problem/P3291) · 省选/NOI−
- [P3299 [SDOI2013] 保护出题人](https://www.luogu.com.cn/problem/P3299) · 省选/NOI−
- [P3309 [SDOI2014] 向量集](https://www.luogu.com.cn/problem/P3309) · 省选/NOI−
- [P3442 [POI 2006] NAJ-The Invasion](https://www.luogu.com.cn/problem/P3442) · 省选/NOI−

**旋转卡壳**（10 题）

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

**三角剖分**（10 题）

- [P1337 [JSOI2004] 平衡点 / 吊打XXX](https://www.luogu.com.cn/problem/P1337) · 提高
- [P1429 平面最近点对（加强版）](https://www.luogu.com.cn/problem/P1429) · 提高
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P1863 独眼兔](https://www.luogu.com.cn/problem/P1863) · 提高
- [P2116 [NEERC 2001] 城墙](https://www.luogu.com.cn/problem/P2116) · 提高
- [P2589 [ZJOI2006] 碗的叠放](https://www.luogu.com.cn/problem/P2589) · 提高
- [P2742 【模板】二维凸包 / [USACO5.1] 圈奶牛Fencing the Cows](https://www.luogu.com.cn/problem/P2742) · 提高
- [P2924 [USACO08DEC] Largest Fence G](https://www.luogu.com.cn/problem/P2924) · 提高
- [P2992 [USACO10OPEN] Triangle Counting G](https://www.luogu.com.cn/problem/P2992) · 提高
- [P3194 [HNOI2008] 水平可见直线](https://www.luogu.com.cn/problem/P3194) · 提高

**扫描线**（18 题）

- [P1908 逆序对](https://www.luogu.com.cn/problem/P1908) · 普及
- [P1884 [USACO12FEB] Overplanting S](https://www.luogu.com.cn/problem/P1884) · 普及+/提高−
- [P5490 【模板】扫描线 & 矩形面积并](https://www.luogu.com.cn/problem/P5490) · 提高
- [P1972 [SDOI2009] HH 的项链](https://www.luogu.com.cn/problem/P1972) · 提高
- [P4113 [HEOI2012] 采花](https://www.luogu.com.cn/problem/P4113) · 提高
- [P1856 [IOI 1998 / USACO5.5] 矩形周长 Picture](https://www.luogu.com.cn/problem/P1856) · 提高
- [P1502 窗口的星星](https://www.luogu.com.cn/problem/P1502) · 提高
- [P5816 [CQOI2010] 内部白点](https://www.luogu.com.cn/problem/P5816) · 提高
- [P1691 [ICPC 2016 WF] Oil](https://www.luogu.com.cn/problem/P1691) · 省选/NOI−
- [P3081 [USACO13MAR] Hill Walk G](https://www.luogu.com.cn/problem/P3081) · 省选/NOI−
- [P3108 [USACO14OPEN] Cow Optics G](https://www.luogu.com.cn/problem/P3108) · 省选/NOI−
- [P3246 [HNOI2016] 序列](https://www.luogu.com.cn/problem/P3246) · 省选/NOI−
- [P3268 [JLOI2016] 圆的异或并](https://www.luogu.com.cn/problem/P3268) · 省选/NOI−
- [P3576 [POI 2014] MRO-Ant colony](https://www.luogu.com.cn/problem/P3576) · 省选/NOI−
- [P3863 序列](https://www.luogu.com.cn/problem/P3863) · 省选/NOI−
- [P3997 [SHOI2013] 扇形面积并](https://www.luogu.com.cn/problem/P3997) · 省选/NOI−
- [P4088 [USACO18FEB] Slingshot P](https://www.luogu.com.cn/problem/P4088) · 省选/NOI−
- [P4406 [CQOI2005] 三角形面积并](https://www.luogu.com.cn/problem/P4406) · 省选/NOI−

**自适应辛普森积分**（10 题）

- [P4525 【模板】自适应辛普森法 1](https://www.luogu.com.cn/problem/P4525) · 提高+/省选−
- [P3343 [ZJOI2015] 地震后的幻想乡](https://www.luogu.com.cn/problem/P3343) · 省选/NOI−
- [P4526 【模板】自适应辛普森法 2](https://www.luogu.com.cn/problem/P4526) · 省选/NOI−
- [P4725 【模板】多项式对数函数（多项式 ln）](https://www.luogu.com.cn/problem/P4725) · 省选/NOI−
- [P10624 [ICPC 2013 WF] Pollution Solution](https://www.luogu.com.cn/problem/P10624) · 省选/NOI−
- [P16965 [SCCPC 2026] 星系观测计划](https://www.luogu.com.cn/problem/P16965) · 省选/NOI−
- [P3779 [SDOI2017] 龙与地下城](https://www.luogu.com.cn/problem/P3779) · NOI/NOI+/CTSC
- [P4207 [NOI2005] 月下柠檬树](https://www.luogu.com.cn/problem/P4207) · NOI/NOI+/CTSC
- [P7289 「EZEC-5」「KrOI2021」Chasse Neige](https://www.luogu.com.cn/problem/P7289) · NOI/NOI+/CTSC
- [P7292 「EZEC-5」「KrOI2021」Chasse Neige 加强版](https://www.luogu.com.cn/problem/P7292) · NOI/NOI+/CTSC

### 8 高级搜索与基础专题（121 题）

#### 专题

**模拟退火**（47 题）

- [P1001 A+B Problem](https://www.luogu.com.cn/problem/P1001) · 入门
- [P1046 [NOIP 2005 普及组] 陶陶摘苹果](https://www.luogu.com.cn/problem/P1046) · 入门
- [P1047 [NOIP 2005 普及组] 校门外的树](https://www.luogu.com.cn/problem/P1047) · 入门
- [P1980 [NOIP 2013 普及组] 计数问题](https://www.luogu.com.cn/problem/P1980) · 入门
- [P1307 [NOIP 2011 普及组] 数字反转](https://www.luogu.com.cn/problem/P1307) · 入门
- [P1179 [NOIP 2010 普及组] 数字统计](https://www.luogu.com.cn/problem/P1179) · 入门
- [P2345 [USACO04OPEN] MooFest G](https://www.luogu.com.cn/problem/P2345) · 入门
- [P1563 [NOIP 2016 提高组] 玩具谜题](https://www.luogu.com.cn/problem/P1563) · 普及−
- [P1328 [NOIP 2014 提高组] 生活大爆炸版石头剪刀布](https://www.luogu.com.cn/problem/P1328) · 普及−
- [P1098 [NOIP 2007 提高组] 字符串的展开](https://www.luogu.com.cn/problem/P1098) · 普及−
- [P2141 [NOIP 2014 普及组] 珠心算测验](https://www.luogu.com.cn/problem/P2141) · 普及−
- [P11228 [CSP-J 2024] 地图探险](https://www.luogu.com.cn/problem/P11228) · 普及−
- [P5016 [NOIP 2018 普及组] 龙虎斗](https://www.luogu.com.cn/problem/P5016) · 普及−
- [P1003 [NOIP 2011 提高组] 铺地毯](https://www.luogu.com.cn/problem/P1003) · 普及−
- [P2615 [NOIP 2015 提高组] 神奇的幻方](https://www.luogu.com.cn/problem/P2615) · 普及−
- [P1008 [NOIP 1998 普及组] 三连击](https://www.luogu.com.cn/problem/P1008) · 普及−
- [P1618 三连击（升级版）](https://www.luogu.com.cn/problem/P1618) · 普及−
- [P3392 涂条纹](https://www.luogu.com.cn/problem/P3392) · 普及−
- [P3654 First Step (ファーストステップ)](https://www.luogu.com.cn/problem/P3654) · 普及−
- [P1449 后缀表达式](https://www.luogu.com.cn/problem/P1449) · 普及−
- [P1507 NASA的食物计划](https://www.luogu.com.cn/problem/P1507) · 普及−
- [P1518 [USACO2.4] 两只塔姆沃斯牛 The Tamworth Two](https://www.luogu.com.cn/problem/P1518) · 普及
- [P7911 [CSP-J 2021] 网络连接](https://www.luogu.com.cn/problem/P7911) · 普及
- [P1076 [NOIP 2012 普及组] 寻宝](https://www.luogu.com.cn/problem/P1076) · 普及
- [P1058 [NOIP 2008 普及组] 立体图](https://www.luogu.com.cn/problem/P1058) · 普及
- [P4387 【深基15.习9】验证栈序列](https://www.luogu.com.cn/problem/P4387) · 普及
- [P3952 [NOIP 2017 提高组] 时间复杂度](https://www.luogu.com.cn/problem/P3952) · 普及+/提高−
- [P1185 绘制二叉树](https://www.luogu.com.cn/problem/P1185) · 普及+/提高−
- [P1433 吃奶酪](https://www.luogu.com.cn/problem/P1433) · 普及+/提高−
- [P1039 [NOIP 2003 提高组] 侦探推理](https://www.luogu.com.cn/problem/P1039) · 提高
- [P1054 [NOIP 2005 提高组] 等价表达式](https://www.luogu.com.cn/problem/P1054) · 提高
- [P1448 [NOI1998] 围巾裁剪](https://www.luogu.com.cn/problem/P1448) · 提高
- [P5698 [CTSC1998] 算法复杂度](https://www.luogu.com.cn/problem/P5698) · 提高
- [P9754 [CSP-S 2023] 结构体](https://www.luogu.com.cn/problem/P9754) · 提高+/省选−
- [P7196 [CTSC2002] 灭鼠行动](https://www.luogu.com.cn/problem/P7196) · 省选/NOI−
- [P3695 CYaRon!语](https://www.luogu.com.cn/problem/P3695) · 省选/NOI−
- [P2482 [SDOI2010] 猪国杀](https://www.luogu.com.cn/problem/P2482) · 省选/NOI−
- [P3959 [NOIP 2017 提高组] 宝藏](https://www.luogu.com.cn/problem/P3959) · 省选/NOI−
- [P3162 [CQOI2012] 组装](https://www.luogu.com.cn/problem/P3162) · 省选/NOI−
- [P4005 [清华集训 2017] 小 Y 和地铁](https://www.luogu.com.cn/problem/P4005) · 省选/NOI−
- [P4044 [AHOI2014/JSOI2014] 保龄球](https://www.luogu.com.cn/problem/P4044) · 省选/NOI−
- [P4274 [NOI2004] 小H的小屋](https://www.luogu.com.cn/problem/P4274) · 省选/NOI−
- [P4966 基地建设](https://www.luogu.com.cn/problem/P4966) · 省选/NOI−
- [P5544 [JSOI2016] 炸弹攻击1](https://www.luogu.com.cn/problem/P5544) · 省选/NOI−
- [P5928 [清华集训 2014] 文学](https://www.luogu.com.cn/problem/P5928) · 省选/NOI−
- [P5974 [CEOI 2006] ANTENNA](https://www.luogu.com.cn/problem/P5974) · 省选/NOI−
- [P6989 [NEERC 2014] Epic Win!](https://www.luogu.com.cn/problem/P6989) · 省选/NOI−

**爬山法**（10 题）

- [P3162 [CQOI2012] 组装](https://www.luogu.com.cn/problem/P3162) · 省选/NOI−
- [P3959 [NOIP 2017 提高组] 宝藏](https://www.luogu.com.cn/problem/P3959) · 省选/NOI−
- [P4005 [清华集训 2017] 小 Y 和地铁](https://www.luogu.com.cn/problem/P4005) · 省选/NOI−
- [P4044 [AHOI2014/JSOI2014] 保龄球](https://www.luogu.com.cn/problem/P4044) · 省选/NOI−
- [P4274 [NOI2004] 小H的小屋](https://www.luogu.com.cn/problem/P4274) · 省选/NOI−
- [P4966 基地建设](https://www.luogu.com.cn/problem/P4966) · 省选/NOI−
- [P5544 [JSOI2016] 炸弹攻击1](https://www.luogu.com.cn/problem/P5544) · 省选/NOI−
- [P5928 [清华集训 2014] 文学](https://www.luogu.com.cn/problem/P5928) · 省选/NOI−
- [P5974 [CEOI 2006] ANTENNA](https://www.luogu.com.cn/problem/P5974) · 省选/NOI−
- [P6989 [NEERC 2014] Epic Win!](https://www.luogu.com.cn/problem/P6989) · 省选/NOI−

**启发式合并**（11 题）

- [P1955 [NOI2015] 程序自动分析](https://www.luogu.com.cn/problem/P1955) · 普及+/提高−
- [P3521 [POI 2011] ROT-Tree Rotations](https://www.luogu.com.cn/problem/P3521) · 提高+/省选−
- [P1600 [NOIP 2016 提高组] 天天爱跑步](https://www.luogu.com.cn/problem/P1600) · 省选/NOI−
- [P4103 [HEOI2014] 大工程](https://www.luogu.com.cn/problem/P4103) · 省选/NOI−
- [P4219 [BJOI2014] 大融合](https://www.luogu.com.cn/problem/P4219) · 省选/NOI−
- [P5666 [CSP-S 2019] 树的重心](https://www.luogu.com.cn/problem/P5666) · 省选/NOI−
- [P6326 Shopping](https://www.luogu.com.cn/problem/P6326) · 省选/NOI−
- [P6623 [省选联考 2020 A 卷] 树](https://www.luogu.com.cn/problem/P6623) · 省选/NOI−
- [P7597 「EZEC-8」猜树 加强版](https://www.luogu.com.cn/problem/P7597) · 省选/NOI−
- [P7880 [Ynoi2006] rldcot](https://www.luogu.com.cn/problem/P7880) · 省选/NOI−
- [P8026 [ONTAK2015] Bajtocja](https://www.luogu.com.cn/problem/P8026) · 省选/NOI−

**Manacher 算法**（19 题）

- [P1210 [USACO1.3] 最长的回文 Calf Flac](https://www.luogu.com.cn/problem/P1210) · 普及
- [P1872 回文串计数](https://www.luogu.com.cn/problem/P1872) · 普及+/提高−
- [P3805 【模板】Manacher](https://www.luogu.com.cn/problem/P3805) · 提高
- [P1659 [国家集训队] 拉拉队排练](https://www.luogu.com.cn/problem/P1659) · 提高
- [P1723 高手过愚人节](https://www.luogu.com.cn/problem/P1723) · 提高
- [P2601 [ZJOI2009] 对称的正方形](https://www.luogu.com.cn/problem/P2601) · 提高
- [P3501 [POI 2010] ANT-Antisymmetry](https://www.luogu.com.cn/problem/P3501) · 提高
- [P8131 [ICPC 2020 WF] Gene Folding](https://www.luogu.com.cn/problem/P8131) · 提高
- [P12213 [蓝桥杯 2023 国 Python B] 最长回文前后缀](https://www.luogu.com.cn/problem/P12213) · 提高
- [P3279 [SCOI2013] 密码](https://www.luogu.com.cn/problem/P3279) · 省选/NOI−
- [P3546 [POI 2012] PRE-Prefixuffix](https://www.luogu.com.cn/problem/P3546) · 省选/NOI−
- [P4199 万径人踪灭](https://www.luogu.com.cn/problem/P4199) · 省选/NOI−
- [P4287 [SHOI2011] 双倍回文](https://www.luogu.com.cn/problem/P4287) · 省选/NOI−
- [P8631 [蓝桥杯 2015 国 AC] 切开字符串](https://www.luogu.com.cn/problem/P8631) · 省选/NOI−
- [P9482 [NOI2023] 字符串](https://www.luogu.com.cn/problem/P9482) · 省选/NOI−
- [P9646 [SNCPC2019] Paper-cutting](https://www.luogu.com.cn/problem/P9646) · 省选/NOI−
- [P12977 泪雨 Namid[A]me](https://www.luogu.com.cn/problem/P12977) · 省选/NOI−
- [P14061 【MX-X21-T6】[IAMOI R5] 希望有羽毛和翅膀](https://www.luogu.com.cn/problem/P14061) · 省选/NOI−
- [P14830 [THUPC 2026 初赛] 回响形态](https://www.luogu.com.cn/problem/P14830) · 省选/NOI−

**最小表示法**（10 题）

- [P3162 [CQOI2012] 组装](https://www.luogu.com.cn/problem/P3162) · 省选/NOI−
- [P3959 [NOIP 2017 提高组] 宝藏](https://www.luogu.com.cn/problem/P3959) · 省选/NOI−
- [P4005 [清华集训 2017] 小 Y 和地铁](https://www.luogu.com.cn/problem/P4005) · 省选/NOI−
- [P4044 [AHOI2014/JSOI2014] 保龄球](https://www.luogu.com.cn/problem/P4044) · 省选/NOI−
- [P4274 [NOI2004] 小H的小屋](https://www.luogu.com.cn/problem/P4274) · 省选/NOI−
- [P4966 基地建设](https://www.luogu.com.cn/problem/P4966) · 省选/NOI−
- [P5544 [JSOI2016] 炸弹攻击1](https://www.luogu.com.cn/problem/P5544) · 省选/NOI−
- [P5928 [清华集训 2014] 文学](https://www.luogu.com.cn/problem/P5928) · 省选/NOI−
- [P5974 [CEOI 2006] ANTENNA](https://www.luogu.com.cn/problem/P5974) · 省选/NOI−
- [P6989 [NEERC 2014] Epic Win!](https://www.luogu.com.cn/problem/P6989) · 省选/NOI−

**构造**（14 题）

- [P1827 [USACO3.4] 美国血统 American Heritage](https://www.luogu.com.cn/problem/P1827) · 普及−
- [P1160 队列安排](https://www.luogu.com.cn/problem/P1160) · 普及
- [P11229 [CSP-J 2024] 小木棍](https://www.luogu.com.cn/problem/P11229) · 普及
- [P2893 [USACO08FEB] Making the Grade G](https://www.luogu.com.cn/problem/P2893) · 提高
- [P3220 [HNOI2012] 与非](https://www.luogu.com.cn/problem/P3220) · 省选/NOI−
- [P3226 [HNOI2012] 集合选数](https://www.luogu.com.cn/problem/P3226) · 省选/NOI−
- [P3553 [POI 2013] INS-Inspector](https://www.luogu.com.cn/problem/P3553) · 省选/NOI−
- [P3566 [POI 2014] KLO-Bricks](https://www.luogu.com.cn/problem/P3566) · 省选/NOI−
- [P3599 Koishi Loves Construction](https://www.luogu.com.cn/problem/P3599) · 省选/NOI−
- [P3640 [APIO2013] 出题人](https://www.luogu.com.cn/problem/P3640) · 省选/NOI−
- [P3666 [USACO17OPEN] COWBASIC P](https://www.luogu.com.cn/problem/P3666) · 省选/NOI−
- [P3715 [BJOI2017] 魔法咒语](https://www.luogu.com.cn/problem/P3715) · 省选/NOI−
- [P3765 总统选举](https://www.luogu.com.cn/problem/P3765) · 省选/NOI−
- [P3830 [SHOI2012] 随机树](https://www.luogu.com.cn/problem/P3830) · 省选/NOI−

**打表**（10 题）

- [P3162 [CQOI2012] 组装](https://www.luogu.com.cn/problem/P3162) · 省选/NOI−
- [P3959 [NOIP 2017 提高组] 宝藏](https://www.luogu.com.cn/problem/P3959) · 省选/NOI−
- [P4005 [清华集训 2017] 小 Y 和地铁](https://www.luogu.com.cn/problem/P4005) · 省选/NOI−
- [P4044 [AHOI2014/JSOI2014] 保龄球](https://www.luogu.com.cn/problem/P4044) · 省选/NOI−
- [P4274 [NOI2004] 小H的小屋](https://www.luogu.com.cn/problem/P4274) · 省选/NOI−
- [P4966 基地建设](https://www.luogu.com.cn/problem/P4966) · 省选/NOI−
- [P5544 [JSOI2016] 炸弹攻击1](https://www.luogu.com.cn/problem/P5544) · 省选/NOI−
- [P5928 [清华集训 2014] 文学](https://www.luogu.com.cn/problem/P5928) · 省选/NOI−
- [P5974 [CEOI 2006] ANTENNA](https://www.luogu.com.cn/problem/P5974) · 省选/NOI−
- [P6989 [NEERC 2014] Epic Win!](https://www.luogu.com.cn/problem/P6989) · 省选/NOI−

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
