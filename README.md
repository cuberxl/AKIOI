# AKIOI · 洛谷题单

按算法编排的洛谷刷题站，分三块：**专项训练**（9 个 Part、1446 题）、**实用工具**、**真题模拟**。

章节编号与 [Coders-Note](https://cuberxl.github.io/Coders-Note/) 的笔记一一对应（B 基础、P 提高），每个 Part 都能直接跳到对应笔记。

经典题目参考《算法竞赛进阶指南》、AcWing 算法基础课 / 提高课与洛谷《深入浅出》，再按算法重新编排。每一章都从入门铺到省选——「算法基础」不等于简单。

在线访问：[cuberxl.github.io/AKIOI](https://cuberxl.github.io/AKIOI/)

![AKIOI 题单预览](docs/preview.png)

## 章节总览

编号与 [Coders-Note](https://cuberxl.github.io/Coders-Note/) 的笔记章节一一对应（B 为基础、P 为提高），每章末尾可直接跳到对应笔记。

| 编号 | 章 | 题数 | 难度跨度 | 笔记 |
| :-: | :-- | :-: | :-- | :-- |
| **0** | 前置能力 | 40 | 入门 → 普及− | — |
| **1** | 基础算法 | 100 | 入门 → 提高 | — |
| **2** | 数据结构 | 286 | 暂无评定 → 省选/NOI− | — |
| **3** | 搜索与图论 | 397 | 暂无评定 → NOI/NOI+/CTSC | — |
| **4** | 数学知识 | 220 | 普及 → NOI/NOI+/CTSC | — |
| **5** | 动态规划 | 200 | 普及− → 省选/NOI− | — |
| **6** | 贪心 | 40 | 普及 → 省选/NOI− | — |
| **7** | 计算几何 | 98 | 普及+/提高− → NOI/NOI+/CTSC | — |
| **8** | 高级搜索与基础专题 | 65 | 普及 → NOI/NOI+/CTSC | — |

## 难度分布

| 难度 | 题数 | |
| :-- | :-: | :-- |
| 暂无评定 | 2 |  |
| 入门 | 40 | █ |
| 普及− | 95 | ███ |
| 普及 | 107 | ████ |
| 普及+/提高− | 238 | ████████ |
| 提高 | 302 | ██████████ |
| 提高+/省选− | 40 | █ |
| 省选/NOI− | 581 | ████████████████████ |
| NOI/NOI+/CTSC | 41 | █ |

## 章节明细

### 0 前置能力（40 题）

#### 前置

**编程语言基础、STL、输入输出、调试**（10 题）

- [B2001 入门测试题目](https://www.luogu.com.cn/problem/B2001) · 入门
- [B2002 Hello,World!](https://www.luogu.com.cn/problem/B2002) · 入门
- [B2003 输出第二个整数](https://www.luogu.com.cn/problem/B2003) · 入门
- [B2004 对齐输出](https://www.luogu.com.cn/problem/B2004) · 入门
- [B2005 字符三角形](https://www.luogu.com.cn/problem/B2005) · 入门
- [B2006 地球人口承载力估计](https://www.luogu.com.cn/problem/B2006) · 入门
- [B2007 A + B 问题](https://www.luogu.com.cn/problem/B2007) · 入门
- [B2008 计算 (a+b)×c 的值](https://www.luogu.com.cn/problem/B2008) · 入门
- [B2009 计算 (a+b)/c 的值](https://www.luogu.com.cn/problem/B2009) · 入门
- [B2010 带余除法](https://www.luogu.com.cn/problem/B2010) · 入门

**递归与迭代**（10 题）

- [P2907 [USACO08OPEN] Roads Around The Farm S](https://www.luogu.com.cn/problem/P2907) · 入门
- [B2127 求正整数 2 和 n 之间的完全数](https://www.luogu.com.cn/problem/B2127) · 入门
- [B2128 素数个数](https://www.luogu.com.cn/problem/B2128) · 入门
- [B2129 最大数 max(x,y,z)](https://www.luogu.com.cn/problem/B2129) · 入门
- [B2130 简单算术表达式求值](https://www.luogu.com.cn/problem/B2130) · 入门
- [B2131 甲流病人初筛](https://www.luogu.com.cn/problem/B2131) · 入门
- [B2132 素数对](https://www.luogu.com.cn/problem/B2132) · 入门
- [B2133 我家的门牌号](https://www.luogu.com.cn/problem/B2133) · 入门
- [B2135 单词替换](https://www.luogu.com.cn/problem/B2135) · 入门
- [B2136 素数回文数的个数](https://www.luogu.com.cn/problem/B2136) · 入门

**位运算基础**（10 题）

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

**数学基础：初等数论、集合、排列组合直觉**（10 题）

- [B4025 最大公约数](https://www.luogu.com.cn/problem/B4025) · 入门
- [B4031 [语言月赛 202409] 始终](https://www.luogu.com.cn/problem/B4031) · 入门
- [P1304 哥德巴赫猜想](https://www.luogu.com.cn/problem/P1304) · 入门
- [B2085 第 n 小的质数](https://www.luogu.com.cn/problem/B2085) · 入门
- [B2137 判决素数个数](https://www.luogu.com.cn/problem/B2137) · 入门
- [P1888 三角函数](https://www.luogu.com.cn/problem/P1888) · 入门
- [B3736 [信息与未来 2018] 最大公约数](https://www.luogu.com.cn/problem/B3736) · 入门
- [P3383 【模板】线性筛素数](https://www.luogu.com.cn/problem/P3383) · 普及−
- [B3715 分解质因子 2](https://www.luogu.com.cn/problem/B3715) · 普及−
- [B3871 [GESP202309 五级] 因数分解](https://www.luogu.com.cn/problem/B3871) · 普及−

### 1 基础算法（100 题）

**排序：快排、归并排序、排序应用**（10 题）

- [P1152 欢乐的跳](https://www.luogu.com.cn/problem/P1152) · 入门
- [P1897 电梯里的尴尬](https://www.luogu.com.cn/problem/P1897) · 入门
- [B2158 谁考了第 k 名](https://www.luogu.com.cn/problem/B2158) · 入门
- [P1051 [NOIP 2005 提高组] 谁拿了最多奖学金](https://www.luogu.com.cn/problem/P1051) · 普及−
- [P1059 [NOIP 2006 普及组] 明明的随机数](https://www.luogu.com.cn/problem/P1059) · 普及−
- [P1068 [NOIP 2009 普及组] 分数线划定](https://www.luogu.com.cn/problem/P1068) · 普及−
- [P1088 [NOIP 2004 普及组] 火星人](https://www.luogu.com.cn/problem/P1088) · 普及−
- [P1093 [NOIP 2007 普及组] 奖学金](https://www.luogu.com.cn/problem/P1093) · 普及−
- [P1094 [NOIP 2007 普及组] 纪念品分组](https://www.luogu.com.cn/problem/P1094) · 普及−
- [P1097 [NOIP 2007 提高组] 统计数字](https://www.luogu.com.cn/problem/P1097) · 普及−

**整数二分与浮点二分**（10 题）

- [P1024 [NOIP 2001 提高组] 一元三次方程求解](https://www.luogu.com.cn/problem/P1024) · 普及−
- [P1102 A-B 数对](https://www.luogu.com.cn/problem/P1102) · 普及−
- [P1147 连续正整数和](https://www.luogu.com.cn/problem/P1147) · 普及−
- [P1163 银行贷款](https://www.luogu.com.cn/problem/P1163) · 普及−
- [P1258 小车问题](https://www.luogu.com.cn/problem/P1258) · 普及−
- [P1296 奶牛的耳语](https://www.luogu.com.cn/problem/P1296) · 普及−
- [P1571 眼红的 Medusa](https://www.luogu.com.cn/problem/P1571) · 普及−
- [P1678 烦恼的高考志愿](https://www.luogu.com.cn/problem/P1678) · 普及−
- [P1733 猜数（IO交互版）](https://www.luogu.com.cn/problem/P1733) · 普及−
- [P1638 逛画展](https://www.luogu.com.cn/problem/P1638) · 普及

**答案二分**（10 题）

- [P1337 [JSOI2004] 平衡点 / 吊打XXX](https://www.luogu.com.cn/problem/P1337) · 提高
- [P1486 [NOI2004] 郁闷的出纳员](https://www.luogu.com.cn/problem/P1486) · 提高
- [P1528 切蛋糕【疑似错题】](https://www.luogu.com.cn/problem/P1528) · 提高
- [P1533 可怜的狗狗](https://www.luogu.com.cn/problem/P1533) · 提高
- [P1565 牛宫](https://www.luogu.com.cn/problem/P1565) · 提高
- [P1574 超级数](https://www.luogu.com.cn/problem/P1574) · 提高
- [P1642 规划](https://www.luogu.com.cn/problem/P1642) · 提高
- [P1663 山](https://www.luogu.com.cn/problem/P1663) · 提高
- [P1768 天路](https://www.luogu.com.cn/problem/P1768) · 提高
- [P1783 海滩防御](https://www.luogu.com.cn/problem/P1783) · 提高

**高精度加减乘除**（10 题）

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

**前缀和与差分（一维/二维）**（10 题）

- [P1614 爱与愁的心痛](https://www.luogu.com.cn/problem/P1614) · 入门
- [P3717 [AHOI2017初中组] cover](https://www.luogu.com.cn/problem/P3717) · 入门
- [P1077 [NOIP 2012 普及组] 摆花](https://www.luogu.com.cn/problem/P1077) · 普及−
- [P1115 最大子段和](https://www.luogu.com.cn/problem/P1115) · 普及−
- [P1387 最大正方形](https://www.luogu.com.cn/problem/P1387) · 普及−
- [P1569 [USACO11FEB] Generic Cow Protests](https://www.luogu.com.cn/problem/P1569) · 普及−
- [P2004 领地选择](https://www.luogu.com.cn/problem/P2004) · 普及−
- [P1204 [USACO1.2] 挤牛奶 Milking Cows](https://www.luogu.com.cn/problem/P1204) · 普及−
- [P1481 魔族密码](https://www.luogu.com.cn/problem/P1481) · 普及−
- [P1496 火烧赤壁](https://www.luogu.com.cn/problem/P1496) · 普及−

**双指针算法（同向/相向）**（10 题）

- [P1381 单词背诵](https://www.luogu.com.cn/problem/P1381) · 普及+/提高−
- [P1668 [USACO04DEC] Cleaning Shifts S](https://www.luogu.com.cn/problem/P1668) · 普及+/提高−
- [P1736 创意吃鱼法](https://www.luogu.com.cn/problem/P1736) · 普及+/提高−
- [P2564 [SCOI2009] 生日礼物](https://www.luogu.com.cn/problem/P2564) · 普及+/提高−
- [P2652 同花顺](https://www.luogu.com.cn/problem/P2652) · 普及+/提高−
- [P2698 [USACO12MAR] Flowerpot S](https://www.luogu.com.cn/problem/P2698) · 普及+/提高−
- [P3069 [USACO13JAN] Cow Lineup G](https://www.luogu.com.cn/problem/P3069) · 普及+/提高−
- [P3173 [HAOI2009] 巧克力](https://www.luogu.com.cn/problem/P3173) · 普及+/提高−
- [P3522 [POI 2011] TEM-Temperature](https://www.luogu.com.cn/problem/P3522) · 普及+/提高−
- [P4805 [CCC 2016] 合并饭团](https://www.luogu.com.cn/problem/P4805) · 普及+/提高−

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

**离散化**（10 题）

- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1052 [NOIP 2005 提高组] 过河](https://www.luogu.com.cn/problem/P1052) · 普及+/提高−
- [P1637 三元上升子序列](https://www.luogu.com.cn/problem/P1637) · 普及+/提高−
- [P1884 [USACO12FEB] Overplanting S](https://www.luogu.com.cn/problem/P1884) · 普及+/提高−
- [P1955 [NOI2015] 程序自动分析](https://www.luogu.com.cn/problem/P1955) · 普及+/提高−
- [P2070 [USACO13JAN] 刷墙 Painting the Fence B](https://www.luogu.com.cn/problem/P2070) · 普及+/提高−
- [P2163 [SHOI2007] 园丁的烦恼](https://www.luogu.com.cn/problem/P2163) · 普及+/提高−
- [P2205 [USACO13JAN] 刷墙 Painting the Fence S](https://www.luogu.com.cn/problem/P2205) · 普及+/提高−
- [P2318 [HNOI2005] 虚拟内存](https://www.luogu.com.cn/problem/P2318) · 普及+/提高−
- [P2343 宝石管理系统](https://www.luogu.com.cn/problem/P2343) · 普及+/提高−

**区间合并**（10 题）

- [P1904 天际线](https://www.luogu.com.cn/problem/P1904) · 普及−
- [P3028 [USACO10OCT] Soda Machine G](https://www.luogu.com.cn/problem/P3028) · 普及−
- [P1193 洛谷团队训练 VS 传统团队训练](https://www.luogu.com.cn/problem/P1193) · 普及
- [P1327 数列排序](https://www.luogu.com.cn/problem/P1327) · 普及
- [P1360 [USACO07MAR] Gold Balanced Lineup G](https://www.luogu.com.cn/problem/P1360) · 普及
- [P1774 最接近神的人](https://www.luogu.com.cn/problem/P1774) · 普及
- [P1908 逆序对](https://www.luogu.com.cn/problem/P1908) · 普及
- [P1975 [国家集训队] 排队](https://www.luogu.com.cn/problem/P1975) · 普及
- [P2220 [HAOI2012] 容易题](https://www.luogu.com.cn/problem/P2220) · 普及
- [P2286 [HNOI2004] 宠物收养场](https://www.luogu.com.cn/problem/P2286) · 普及

**RMQ 区间最值查询**（10 题）

- [P1198 [JSOI2008] 最大数](https://www.luogu.com.cn/problem/P1198) · 普及+/提高−
- [P1725 琪露诺](https://www.luogu.com.cn/problem/P1725) · 普及+/提高−
- [P1997 faebdc 的烦恼](https://www.luogu.com.cn/problem/P1997) · 普及+/提高−
- [P2216 [HAOI2007] 理想的正方形](https://www.luogu.com.cn/problem/P2216) · 普及+/提高−
- [P2219 [HAOI2007] 修筑绿化带](https://www.luogu.com.cn/problem/P2219) · 提高
- [P2471 [SCOI2007] 降雨量](https://www.luogu.com.cn/problem/P2471) · 提高
- [P3124 [USACO15OPEN] Trapped in the Haybales S](https://www.luogu.com.cn/problem/P3124) · 提高
- [P3127 [USACO15OPEN] Trapped in the Haybales G](https://www.luogu.com.cn/problem/P3127) · 提高
- [P3794 签到题IV](https://www.luogu.com.cn/problem/P3794) · 提高
- [P5012 水の数列](https://www.luogu.com.cn/problem/P5012) · 提高

### 2 数据结构（286 题）

#### 线性结构

**链表与邻接表**（10 题）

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

**栈与队列**（10 题）

- [P1573 栈的操作](https://www.luogu.com.cn/problem/P1573) · 暂无评定
- [P1427 小鱼的数字游戏](https://www.luogu.com.cn/problem/P1427) · 入门
- [P1739 表达式括号匹配](https://www.luogu.com.cn/problem/P1739) · 入门
- [P2084 进制转换](https://www.luogu.com.cn/problem/P2084) · 入门
- [P1165 日志分析](https://www.luogu.com.cn/problem/P1165) · 普及−
- [P1241 括号序列](https://www.luogu.com.cn/problem/P1241) · 普及−
- [P1449 后缀表达式](https://www.luogu.com.cn/problem/P1449) · 普及−
- [P1981 [NOIP 2013 普及组] 表达式求值](https://www.luogu.com.cn/problem/P1981) · 普及−
- [B2165 括号匹配](https://www.luogu.com.cn/problem/B2165) · 普及−
- [P3056 [USACO12NOV] Clumsy Cows S](https://www.luogu.com.cn/problem/P3056) · 普及−

**单调栈与单调队列**（10 题）

- [P1295 [TJOI2011] 书架](https://www.luogu.com.cn/problem/P1295) · 提高
- [P2209 [USACO13OPEN] Fuel Economy S](https://www.luogu.com.cn/problem/P2209) · 提高
- [P2897 [USACO08JAN] Artificial Lake G](https://www.luogu.com.cn/problem/P2897) · 提高
- [P3400 仓鼠窝](https://www.luogu.com.cn/problem/P3400) · 提高
- [P3503 [POI 2010] KLO-Blocks](https://www.luogu.com.cn/problem/P3503) · 提高
- [P5300 [GXOI/GZOI2019] 与或和](https://www.luogu.com.cn/problem/P5300) · 提高
- [P5648 Mivik的神力](https://www.luogu.com.cn/problem/P5648) · 提高
- [P5927 [JSOI2010] 下棋问题](https://www.luogu.com.cn/problem/P5927) · 提高
- [P6198 [EER1] 单调栈](https://www.luogu.com.cn/problem/P6198) · 提高
- [P6283 [USACO20OPEN] The Moo Particle S](https://www.luogu.com.cn/problem/P6283) · 提高

**Hash 表**（10 题）

- [P1225 [CEOI 1999] 黑白棋游戏](https://www.luogu.com.cn/problem/P1225) · 普及+/提高−
- [P1333 瑞瑞的木棍](https://www.luogu.com.cn/problem/P1333) · 普及+/提高−
- [P1379 八数码难题](https://www.luogu.com.cn/problem/P1379) · 普及+/提高−
- [P1470 [IOI 1996 / USACO2.3] 最长前缀 Longest Prefix](https://www.luogu.com.cn/problem/P1470) · 普及+/提高−
- [P1688 新单词接龙问题](https://www.luogu.com.cn/problem/P1688) · 普及+/提高−
- [P1872 回文串计数](https://www.luogu.com.cn/problem/P1872) · 普及+/提高−
- [P1949 [NOI2001] 聪明的打字员](https://www.luogu.com.cn/problem/P1949) · 普及+/提高−
- [P2312 [NOIP 2014 提高组] 解方程](https://www.luogu.com.cn/problem/P2312) · 普及+/提高−
- [P2363 马农](https://www.luogu.com.cn/problem/P2363) · 普及+/提高−
- [P2578 [ZJOI2005] 九数码游戏](https://www.luogu.com.cn/problem/P2578) · 普及+/提高−

#### 字符串结构

**KMP**（10 题）

- [P2353 背单词](https://www.luogu.com.cn/problem/P2353) · 提高
- [P2375 [NOI2014] 动物园](https://www.luogu.com.cn/problem/P2375) · 提高
- [P3082 [USACO13MAR] Necklace G](https://www.luogu.com.cn/problem/P3082) · 提高
- [P3435 [POI 2006] OKR-Periods of Words](https://www.luogu.com.cn/problem/P3435) · 提高
- [P3502 [POI 2010] CHO-Hamsters](https://www.luogu.com.cn/problem/P3502) · 提高
- [P4824 [USACO15FEB] Censoring S](https://www.luogu.com.cn/problem/P4824) · 提高
- [P5256 [JSOI2013] 编程作业](https://www.luogu.com.cn/problem/P5256) · 提高
- [P5829 【模板】失配树](https://www.luogu.com.cn/problem/P5829) · 提高
- [P8112 [Cnoi2021] 符文破译](https://www.luogu.com.cn/problem/P8112) · 提高
- [P8142 [ICPC 2020 WF] Which Planet is This?!](https://www.luogu.com.cn/problem/P8142) · 提高

**Trie**（10 题）

- [P2237 [USACO14FEB] Auto-complete S](https://www.luogu.com.cn/problem/P2237) · 普及+/提高−
- [P1666 前缀单词](https://www.luogu.com.cn/problem/P1666) · 提高
- [P3065 [USACO12DEC] First! G](https://www.luogu.com.cn/problem/P3065) · 提高
- [P4407 [JSOI2009] 电子字典](https://www.luogu.com.cn/problem/P4407) · 提高
- [P4471 [BJWC2018] 词韵](https://www.luogu.com.cn/problem/P4471) · 提高
- [P4683 [IOI 2008] Type Printer](https://www.luogu.com.cn/problem/P4683) · 提高
- [P5629 【AFOI-19】区间与除法](https://www.luogu.com.cn/problem/P5629) · 提高
- [P6088 [JSOI2015] 字符串树](https://www.luogu.com.cn/problem/P6088) · 提高
- [P6286 [COCI 2016/2017 #1] Cezar](https://www.luogu.com.cn/problem/P6286) · 提高
- [P6587 超超的序列 加强](https://www.luogu.com.cn/problem/P6587) · 提高

**AC 自动机**（10 题）

- [P2336 [SCOI2012] 喵星球上的点名](https://www.luogu.com.cn/problem/P2336) · 省选/NOI−
- [P2414 [NOI2011] 阿狸的打字机](https://www.luogu.com.cn/problem/P2414) · 省选/NOI−
- [P2603 [ZJOI2008] 无序运动](https://www.luogu.com.cn/problem/P2603) · 省选/NOI−
- [P3715 [BJOI2017] 魔法咒语](https://www.luogu.com.cn/problem/P3715) · 省选/NOI−
- [P3883 [JLOI2008] 棋局定式](https://www.luogu.com.cn/problem/P3883) · 省选/NOI−
- [P4045 [JSOI2009] 密码](https://www.luogu.com.cn/problem/P4045) · 省选/NOI−
- [P4569 [BJWC2011] 禁忌](https://www.luogu.com.cn/problem/P4569) · 省选/NOI−
- [P4600 [HEOI2012] 旅行问题](https://www.luogu.com.cn/problem/P4600) · 省选/NOI−
- [P5319 [BJOI2019] 奥术神杖](https://www.luogu.com.cn/problem/P5319) · 省选/NOI−
- [P5840 [COCI 2014/2015 #5] Divljak](https://www.luogu.com.cn/problem/P5840) · 省选/NOI−

**后缀数组**（10 题）

- [P1117 [NOI2016] 优秀的拆分](https://www.luogu.com.cn/problem/P1117) · 省选/NOI−
- [P2178 [NOI2015] 品酒大会](https://www.luogu.com.cn/problem/P2178) · 省选/NOI−
- [P2463 [SDOI2008] Sandy 的卡片](https://www.luogu.com.cn/problem/P2463) · 省选/NOI−
- [P3002 [USACO10DEC] Threatening Letter G](https://www.luogu.com.cn/problem/P3002) · 省选/NOI−
- [P3181 [HAOI2016] 找相同字符](https://www.luogu.com.cn/problem/P3181) · 省选/NOI−
- [P3649 [APIO2014] 回文串](https://www.luogu.com.cn/problem/P3649) · 省选/NOI−
- [P3804 【模板】后缀自动机（SAM）](https://www.luogu.com.cn/problem/P3804) · 省选/NOI−
- [P3975 [TJOI2015] 弦论](https://www.luogu.com.cn/problem/P3975) · 省选/NOI−
- [P4070 [SDOI2016] 生成魔咒](https://www.luogu.com.cn/problem/P4070) · 省选/NOI−
- [P4081 [USACO17DEC] Standing Out from the Herd P](https://www.luogu.com.cn/problem/P4081) · 省选/NOI−

**后缀自动机**（10 题）

- [P3346 [ZJOI2015] 诸神眷顾的幻想乡](https://www.luogu.com.cn/problem/P3346) · 省选/NOI−
- [P4112 [HEOI2015] 最短不公共子串](https://www.luogu.com.cn/problem/P4112) · 省选/NOI−
- [P4465 [国家集训队] JZPSTR](https://www.luogu.com.cn/problem/P4465) · 省选/NOI−
- [P5212 SubString](https://www.luogu.com.cn/problem/P5212) · 省选/NOI−
- [P5341 [TJOI2019] 甲苯先生和大中锋的字符串](https://www.luogu.com.cn/problem/P5341) · 省选/NOI−
- [P5555 秩序魔咒](https://www.luogu.com.cn/problem/P5555) · 省选/NOI−
- [P5685 [JSOI2013] 快乐的 JYY](https://www.luogu.com.cn/problem/P5685) · 省选/NOI−
- [P6139 【模板】广义后缀自动机（广义 SAM）](https://www.luogu.com.cn/problem/P6139) · 省选/NOI−
- [P6540 [COCI 2013/2014 #1] SLASTIČAR](https://www.luogu.com.cn/problem/P6540) · 省选/NOI−
- [P6640 [BJOI2020] 封印](https://www.luogu.com.cn/problem/P6640) · 省选/NOI−

#### 集合与优先结构

**并查集（基础）**（10 题）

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

**并查集（扩展/带权）**（10 题）

- [P1127 词链](https://www.luogu.com.cn/problem/P1127) · 普及+/提高−
- [P1196 [NOI2002] 银河英雄传说](https://www.luogu.com.cn/problem/P1196) · 普及+/提高−
- [P1197 [JSOI2008] 星球大战](https://www.luogu.com.cn/problem/P1197) · 普及+/提高−
- [P1347 [ECNA 2001] 排序](https://www.luogu.com.cn/problem/P1347) · 普及+/提高−
- [P1363 幻象迷宫](https://www.luogu.com.cn/problem/P1363) · 普及+/提高−
- [P1525 [NOIP 2010 提高组] 关押罪犯](https://www.luogu.com.cn/problem/P1525) · 普及+/提高−
- [P1524 十字绣](https://www.luogu.com.cn/problem/P1524) · 提高
- [P1967 [NOIP 2013 提高组] 货车运输](https://www.luogu.com.cn/problem/P1967) · 提高
- [P2127 序列排序](https://www.luogu.com.cn/problem/P2127) · 提高
- [P2266 爱的供养](https://www.luogu.com.cn/problem/P2266) · 提高

**堆（基础）**（10 题）

- [P1190 [NOIP 2010 普及组] 接水问题](https://www.luogu.com.cn/problem/P1190) · 普及−
- [P1628 合并序列](https://www.luogu.com.cn/problem/P1628) · 普及−
- [P2369 EXCEEDED WARNING A](https://www.luogu.com.cn/problem/P2369) · 普及−
- [P9214 [入门赛 #11] 洛谷评测机模拟器 (Hard Version)](https://www.luogu.com.cn/problem/P9214) · 普及−
- [P3887 [GDOI2014] 世界杯](https://www.luogu.com.cn/problem/P3887) · 普及−
- [P1090 [NOIP 2004 提高组] 合并果子](https://www.luogu.com.cn/problem/P1090) · 普及
- [P1110 [ZJOI2007] 报表统计](https://www.luogu.com.cn/problem/P1110) · 普及
- [P1168 中位数](https://www.luogu.com.cn/problem/P1168) · 普及
- [P1334 瑞瑞的木板](https://www.luogu.com.cn/problem/P1334) · 普及
- [P1336 最佳课题选择](https://www.luogu.com.cn/problem/P1336) · 普及

**堆（扩展应用）**（10 题）

- [P1456 Monkey King](https://www.luogu.com.cn/problem/P1456) · 提高
- [P2713 罗马游戏](https://www.luogu.com.cn/problem/P2713) · 提高
- [P3377 【模板】可并堆 1](https://www.luogu.com.cn/problem/P3377) · 提高
- [P10641 BZOJ3252 攻略](https://www.luogu.com.cn/problem/P10641) · 提高
- [P11266 【模板】可并堆 2](https://www.luogu.com.cn/problem/P11266) · 提高
- [P1382 楼房](https://www.luogu.com.cn/problem/P1382) · 提高
- [P1484 种树](https://www.luogu.com.cn/problem/P1484) · 提高
- [P1491 集合位置](https://www.luogu.com.cn/problem/P1491) · 提高
- [P1954 [NOI2010] 航空管制](https://www.luogu.com.cn/problem/P1954) · 提高
- [P2168 [NOI2015] 荷马史诗](https://www.luogu.com.cn/problem/P2168) · 提高

#### 树形与区间结构

**树状数组**（10 题）

- [P1438 无聊的数列](https://www.luogu.com.cn/problem/P1438) · 普及+/提高−
- [P1439 两个排列的最长公共子序列](https://www.luogu.com.cn/problem/P1439) · 普及+/提高−
- [P1728 [PA 2014] Parking](https://www.luogu.com.cn/problem/P1728) · 提高
- [P1966 [NOIP 2013 提高组] 火柴排队](https://www.luogu.com.cn/problem/P1966) · 提高
- [P1972 [SDOI2009] HH 的项链](https://www.luogu.com.cn/problem/P1972) · 提高
- [P2122 还教室](https://www.luogu.com.cn/problem/P2122) · 提高
- [P2263 命运的彼方](https://www.luogu.com.cn/problem/P2263) · 提高
- [P2448 无尽的生命](https://www.luogu.com.cn/problem/P2448) · 提高
- [P2667 [TJOI2012] 防御](https://www.luogu.com.cn/problem/P2667) · 提高
- [P2672 [NOIP 2015 普及组] 推销员](https://www.luogu.com.cn/problem/P2672) · 提高

**线段树（一维）**（10 题）

- [P1186 玛丽卡](https://www.luogu.com.cn/problem/P1186) · 提高
- [P1442 铁球落地](https://www.luogu.com.cn/problem/P1442) · 提高
- [P1471 方差](https://www.luogu.com.cn/problem/P1471) · 提高
- [P1502 窗口的星星](https://www.luogu.com.cn/problem/P1502) · 提高
- [P1545 [USACO04DEC] Dividing the Path G](https://www.luogu.com.cn/problem/P1545) · 提高
- [P1607 [USACO09FEB] Fair Shuttle G](https://www.luogu.com.cn/problem/P1607) · 提高
- [P1712 [NOI2016] 区间](https://www.luogu.com.cn/problem/P1712) · 提高
- [P1856 [IOI 1998 / USACO5.5] 矩形周长 Picture](https://www.luogu.com.cn/problem/P1856) · 提高
- [P1937 [USACO10MAR] Barn Allocation G](https://www.luogu.com.cn/problem/P1937) · 提高
- [P2061 [USACO07OPEN] City Horizon S](https://www.luogu.com.cn/problem/P2061) · 提高

**线段树（二维）**（10 题）

- [P3242 [HNOI2015] 接水果](https://www.luogu.com.cn/problem/P3242) · 省选/NOI−
- [P3248 [HNOI2016] 树](https://www.luogu.com.cn/problem/P3248) · 省选/NOI−
- [P3578 [POI 2014] LAM-Solar lamps](https://www.luogu.com.cn/problem/P3578) · 省选/NOI−
- [P3759 [TJOI2017] 不勤劳的图书管理员](https://www.luogu.com.cn/problem/P3759) · 省选/NOI−
- [P4088 [USACO18FEB] Slingshot P](https://www.luogu.com.cn/problem/P4088) · 省选/NOI−
- [P4093 [HEOI2016/TJOI2016] 序列](https://www.luogu.com.cn/problem/P4093) · 省选/NOI−
- [P4175 [CTSC2008] 网络管理](https://www.luogu.com.cn/problem/P4175) · 省选/NOI−
- [P4587 [FJOI2016] 神秘数](https://www.luogu.com.cn/problem/P4587) · 省选/NOI−
- [P4592 [TJOI2018] 异或](https://www.luogu.com.cn/problem/P4592) · 省选/NOI−
- [P4690 [Ynoi Easy Round 2016] 镜中的昆虫](https://www.luogu.com.cn/problem/P4690) · 省选/NOI−

**可持久化数据结构**（10 题）

- [P3835 【模板】可持久化平衡树](https://www.luogu.com.cn/problem/P3835) · 省选/NOI−
- [P4098 [HEOI2013] ALO](https://www.luogu.com.cn/problem/P4098) · 省选/NOI−
- [P4319 变化的道路](https://www.luogu.com.cn/problem/P4319) · 省选/NOI−
- [P4602 [CTSC2018] 混合果汁](https://www.luogu.com.cn/problem/P4602) · 省选/NOI−
- [P4735 最大异或和](https://www.luogu.com.cn/problem/P4735) · 省选/NOI−
- [P5055 【模板】可持久化文艺平衡树](https://www.luogu.com.cn/problem/P5055) · 省选/NOI−
- [P5283 [十二省联考 2019] 异或粽子](https://www.luogu.com.cn/problem/P5283) · 省选/NOI−
- [P5346 【XR-1】柯南家族](https://www.luogu.com.cn/problem/P5346) · 省选/NOI−
- [P5350 序列](https://www.luogu.com.cn/problem/P5350) · 省选/NOI−
- [P5586 [P5350] 序列 (加强版)](https://www.luogu.com.cn/problem/P5586) · 省选/NOI−

**平衡树（Treap / Splay）**（10 题）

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

- [P5168 xtq玩魔塔](https://www.luogu.com.cn/problem/P5168) · 省选/NOI−
- [P5445 [APIO2019] 路灯](https://www.luogu.com.cn/problem/P5445) · 省选/NOI−
- [P7475 「C.E.L.U-02」简易输入法](https://www.luogu.com.cn/problem/P7475) · 省选/NOI−
- [P7825 「RdOI R3」VSQ](https://www.luogu.com.cn/problem/P7825) · 省选/NOI−
- [P8696 [蓝桥杯 2019 国 A] 分考场](https://www.luogu.com.cn/problem/P8696) · 省选/NOI−
- [P10633 BZOJ2989 数列/BZOJ4170 极光](https://www.luogu.com.cn/problem/P10633) · 省选/NOI−
- [P11348 [KTSC 2023 R2] 团队建设](https://www.luogu.com.cn/problem/P11348) · 省选/NOI−
- [P12685 [国家集训队] 排队 加强版](https://www.luogu.com.cn/problem/P12685) · 省选/NOI−
- [P13084 [NOISG 2017] I want to be the very best too! / 宝可梦大师](https://www.luogu.com.cn/problem/P13084) · 省选/NOI−
- [P14676 [ICPC 2025 Seoul R] Mex Culpa](https://www.luogu.com.cn/problem/P14676) · 省选/NOI−

**树链剖分**（10 题）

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

**动态树**（10 题）

- [P1501 [国家集训队] Tree II](https://www.luogu.com.cn/problem/P1501) · 省选/NOI−
- [P2387 [NOI2014] 魔法森林](https://www.luogu.com.cn/problem/P2387) · 省选/NOI−
- [P3206 [HNOI2010] 城市建设](https://www.luogu.com.cn/problem/P3206) · 省选/NOI−
- [P3637 方程组](https://www.luogu.com.cn/problem/P3637) · 省选/NOI−
- [P3703 [SDOI2017] 树点涂色](https://www.luogu.com.cn/problem/P3703) · 省选/NOI−
- [P3721 [AHOI2017/HNOI2017] 单旋](https://www.luogu.com.cn/problem/P3721) · 省选/NOI−
- [P3976 [TJOI2015] 旅游](https://www.luogu.com.cn/problem/P3976) · 省选/NOI−
- [P3979 遥远的国度](https://www.luogu.com.cn/problem/P3979) · 省选/NOI−
- [P4121 [WC2005] 双面棋盘](https://www.luogu.com.cn/problem/P4121) · 省选/NOI−
- [P4172 [WC2006] 水管局长](https://www.luogu.com.cn/problem/P4172) · 省选/NOI−

**左偏树**（10 题）

- [P3261 [JLOI2015] 城池攻占](https://www.luogu.com.cn/problem/P3261) · 省选/NOI−
- [P3273 [SCOI2011] 棘手的操作](https://www.luogu.com.cn/problem/P3273) · 省选/NOI−
- [P4331 [BalticOI 2004] Sequence (Day1)](https://www.luogu.com.cn/problem/P4331) · 省选/NOI−
- [P4359 [CQOI2016] 伪光滑数](https://www.luogu.com.cn/problem/P4359) · 省选/NOI−
- [P7130 「RdOI R1」平衡常数(balance)](https://www.luogu.com.cn/problem/P7130) · 省选/NOI−
- [P8316 [CQOI2016] 伪光滑数 加强版](https://www.luogu.com.cn/problem/P8316) · 省选/NOI−
- [P8393 [BalticOI 2022] Stranded Far From Home (Day2)](https://www.luogu.com.cn/problem/P8393) · 省选/NOI−
- [P10283 [USACO24OPEN] Identity Theft P](https://www.luogu.com.cn/problem/P10283) · 省选/NOI−
- [P10759 [BalticOI 2024] Jobs](https://www.luogu.com.cn/problem/P10759) · 省选/NOI−
- [P11820 [PA 2015] 健身房 / Siłownia](https://www.luogu.com.cn/problem/P11820) · 省选/NOI−

**点分治与点分树**（10 题）

- [P2664 树上游戏](https://www.luogu.com.cn/problem/P2664) · 省选/NOI−
- [P2993 [FJOI2014] 最短路径树问题](https://www.luogu.com.cn/problem/P2993) · 省选/NOI−
- [P3060 [USACO12NOV] Balanced Trees G](https://www.luogu.com.cn/problem/P3060) · 省选/NOI−
- [P3085 [USACO13OPEN] Yin and Yang G](https://www.luogu.com.cn/problem/P3085) · 省选/NOI−
- [P3292 [SCOI2016] 幸运数字](https://www.luogu.com.cn/problem/P3292) · 省选/NOI−
- [P3714 [BJOI2017] 树的难题](https://www.luogu.com.cn/problem/P3714) · 省选/NOI−
- [P3727 曼哈顿计划E](https://www.luogu.com.cn/problem/P3727) · 省选/NOI−
- [P4075 [SDOI2016] 模式字符串](https://www.luogu.com.cn/problem/P4075) · 省选/NOI−
- [P4115 Qtree4](https://www.luogu.com.cn/problem/P4115) · 省选/NOI−
- [P4183 [USACO18JAN] Cow at Large P](https://www.luogu.com.cn/problem/P4183) · 省选/NOI−

#### 分块与离线

**分块、块状链表**（10 题）

- [P2137 Gty的妹子树](https://www.luogu.com.cn/problem/P2137) · 省选/NOI−
- [P3247 [HNOI2016] 最小公倍数](https://www.luogu.com.cn/problem/P3247) · 省选/NOI−
- [P3700 [CQOI2017] 小 Q 的表格](https://www.luogu.com.cn/problem/P3700) · 省选/NOI−
- [P3707 [SDOI2017] 相关分析](https://www.luogu.com.cn/problem/P3707) · 省选/NOI−
- [P3710 方方方的数据结构](https://www.luogu.com.cn/problem/P3710) · 省选/NOI−
- [P3730 曼哈顿交易](https://www.luogu.com.cn/problem/P3730) · 省选/NOI−
- [P3839 [IOI 2017] The Big Prize](https://www.luogu.com.cn/problem/P3839) · 省选/NOI−
- [P3863 序列](https://www.luogu.com.cn/problem/P3863) · 省选/NOI−
- [P3327 [SDOI2015] 约数个数和](https://www.luogu.com.cn/problem/P3327) · 省选/NOI−
- [P3768 简单的数学题](https://www.luogu.com.cn/problem/P3768) · 省选/NOI−

**莫队（基础）**（10 题）

- [P3246 [HNOI2016] 序列](https://www.luogu.com.cn/problem/P3246) · 省选/NOI−
- [P3604 美好的每一天](https://www.luogu.com.cn/problem/P3604) · 省选/NOI−
- [P3674 小清新人渣的本愿](https://www.luogu.com.cn/problem/P3674) · 省选/NOI−
- [P4074 [WC2013] 糖果公园](https://www.luogu.com.cn/problem/P4074) · 省选/NOI−
- [P4477 [BJWC2018] 基础匹配算法练习题](https://www.luogu.com.cn/problem/P4477) · 省选/NOI−
- [P4688 [Ynoi Easy Round 2016] 掉进兔子洞](https://www.luogu.com.cn/problem/P4688) · 省选/NOI−
- [P4689 [Ynoi Easy Round 2016] 这是我自己的发明](https://www.luogu.com.cn/problem/P4689) · 省选/NOI−
- [P4887 【模板】莫队二次离线 / 第十四分块(前体)](https://www.luogu.com.cn/problem/P4887) · 省选/NOI−
- [P5047 [Ynoi2019 模拟赛] Yuno loves sqrt technology II](https://www.luogu.com.cn/problem/P5047) · 省选/NOI−
- [P5071 [Ynoi Easy Round 2015] 此时此刻的光辉](https://www.luogu.com.cn/problem/P5071) · 省选/NOI−

**莫队（带修改）**（10 题）

- [P1903 【模板】带修莫队 / [国家集训队] 数颜色 / 维护队列](https://www.luogu.com.cn/problem/P1903) · 提高+/省选−
- [P2464 [SDOI2008] 郁闷的小 J](https://www.luogu.com.cn/problem/P2464) · 提高+/省选−
- [P2590 [ZJOI2008] 树的统计](https://www.luogu.com.cn/problem/P2590) · 提高+/省选−
- [P2617 Dynamic Rankings](https://www.luogu.com.cn/problem/P2617) · 提高+/省选−
- [P3245 [HNOI2016] 大数](https://www.luogu.com.cn/problem/P3245) · 提高+/省选−
- [P3567 [POI 2014] KUR-Couriers](https://www.luogu.com.cn/problem/P3567) · 提高+/省选−
- [P5072 [Ynoi Easy Round 2015] 盼君勿忘](https://www.luogu.com.cn/problem/P5072) · 省选/NOI−
- [P5112 FZOUTSY](https://www.luogu.com.cn/problem/P5112) · 省选/NOI−
- [P5355 [Ynoi Easy Round 2017] 由乃的玉米田](https://www.luogu.com.cn/problem/P5355) · 省选/NOI−
- [P5501 [LnOI2019] 来者不拒，去者不追](https://www.luogu.com.cn/problem/P5501) · 省选/NOI−

**CDQ 分治**（10 题）

- [P2487 [SDOI2011] 拦截导弹](https://www.luogu.com.cn/problem/P2487) · 省选/NOI−
- [P2877 [USACO07JAN] Cow School G](https://www.luogu.com.cn/problem/P2877) · 省选/NOI−
- [P3122 [USACO15FEB] Fencing the Herd G](https://www.luogu.com.cn/problem/P3122) · 省选/NOI−
- [P3350 [ZJOI2016] 旅行者](https://www.luogu.com.cn/problem/P3350) · 省选/NOI−
- [P3364 Cool loves touli](https://www.luogu.com.cn/problem/P3364) · 省选/NOI−
- [P3769 [CH弱省胡策R2] TATT](https://www.luogu.com.cn/problem/P3769) · 省选/NOI−
- [P4027 [NOI2007] 货币兑换](https://www.luogu.com.cn/problem/P4027) · 省选/NOI−
- [P4488 [BJWC2018] Kreuzsummen](https://www.luogu.com.cn/problem/P4488) · 省选/NOI−
- [P4849 寻找宝藏](https://www.luogu.com.cn/problem/P4849) · 省选/NOI−
- [P5621 [DBOI2019] 德丽莎世界第一可爱](https://www.luogu.com.cn/problem/P5621) · 省选/NOI−

#### 其他高级结构

**Dancing Links**（6 题）

- [P1784 数独](https://www.luogu.com.cn/problem/P1784) · 普及
- [P10481 [SEERC 2005] Sudoku](https://www.luogu.com.cn/problem/P10481) · 普及+/提高−
- [P10482 Sudoku 2](https://www.luogu.com.cn/problem/P10482) · 提高
- [P1074 [NOIP 2009 提高组] 靶形数独](https://www.luogu.com.cn/problem/P1074) · 提高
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

### 3 搜索与图论（397 题）

#### 搜索

**BFS：Flood Fill**（10 题）

- [P1037 [NOIP 2002 普及组] 产生数](https://www.luogu.com.cn/problem/P1037) · 普及
- [P1135 奇怪的电梯](https://www.luogu.com.cn/problem/P1135) · 普及
- [P1189 [COI 2001] SEARCH](https://www.luogu.com.cn/problem/P1189) · 普及
- [P1032 [NOIP 2002 提高组] 字串变换（疑似错题）](https://www.luogu.com.cn/problem/P1032) · 普及+/提高−
- [P1126 [CERC1996] 机器人搬重物](https://www.luogu.com.cn/problem/P1126) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1606 [USACO07FEB] Lilypad Pond G](https://www.luogu.com.cn/problem/P1606) · 普及+/提高−
- [P1613 跑路](https://www.luogu.com.cn/problem/P1613) · 普及+/提高−
- [P1849 [USACO12MAR] Tractor S](https://www.luogu.com.cn/problem/P1849) · 普及+/提高−
- [P1948 [USACO08JAN] Telephone Lines S](https://www.luogu.com.cn/problem/P1948) · 普及+/提高−

**BFS：最短路模型**（10 题）

- [P1256 [POI 1999 R2] 显示图像](https://www.luogu.com.cn/problem/P1256) · 普及
- [P1332 血色先锋队](https://www.luogu.com.cn/problem/P1332) · 普及
- [P1346 [CHCI 2002 Regional Competition Juniors] 电车](https://www.luogu.com.cn/problem/P1346) · 普及
- [P1364 医院设置](https://www.luogu.com.cn/problem/P1364) · 普及
- [P1395 会议](https://www.luogu.com.cn/problem/P1395) · 普及
- [P1649 [USACO07OCT] Obstacle Course S](https://www.luogu.com.cn/problem/P1649) · 普及
- [P1673 [USACO05FEB] Part Acquisition S](https://www.luogu.com.cn/problem/P1673) · 普及
- [P1735 字母迷宫](https://www.luogu.com.cn/problem/P1735) · 普及
- [P1514 [NOIP 2010 提高组] 引水入城](https://www.luogu.com.cn/problem/P1514) · 提高
- [P1710 地铁涨价](https://www.luogu.com.cn/problem/P1710) · 提高

**BFS：多源 BFS**（10 题）

- [P1747 好奇怪的游戏](https://www.luogu.com.cn/problem/P1747) · 普及
- [P1807 最长路](https://www.luogu.com.cn/problem/P1807) · 普及
- [P1811 最短路](https://www.luogu.com.cn/problem/P1811) · 普及
- [P1825 [USACO11OPEN] Corn Maze S](https://www.luogu.com.cn/problem/P1825) · 普及
- [P1845 影像之结构化特征](https://www.luogu.com.cn/problem/P1845) · 普及
- [P1902 刺杀大使](https://www.luogu.com.cn/problem/P1902) · 普及
- [P1822 魔法指纹](https://www.luogu.com.cn/problem/P1822) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高
- [P1979 [NOIP 2013 提高组] 华容道](https://www.luogu.com.cn/problem/P1979) · 提高+/省选−
- [P1232 [NOI2013] 树的计数](https://www.luogu.com.cn/problem/P1232) · 省选/NOI−

**BFS：最小步数模型**（10 题）

- [P1162 填涂颜色](https://www.luogu.com.cn/problem/P1162) · 普及−
- [P1331 海战](https://www.luogu.com.cn/problem/P1331) · 普及−
- [P1443 马的遍历](https://www.luogu.com.cn/problem/P1443) · 普及−
- [P1451 求细胞数量](https://www.luogu.com.cn/problem/P1451) · 普及−
- [P1460 [USACO2.1] 健康的荷斯坦奶牛 Healthy Holsteins](https://www.luogu.com.cn/problem/P1460) · 普及−
- [P1506 拯救 oibh 总部](https://www.luogu.com.cn/problem/P1506) · 普及−
- [P1588 [USACO07OPEN] Catch That Cow S](https://www.luogu.com.cn/problem/P1588) · 普及−
- [P1596 [USACO10OCT] Lake Counting S](https://www.luogu.com.cn/problem/P1596) · 普及−
- [P1699 [USACO19OPEN] Bucket Brigade B](https://www.luogu.com.cn/problem/P1699) · 普及−
- [P1929 迷之阶梯](https://www.luogu.com.cn/problem/P1929) · 普及

**BFS：双端队列广搜**（10 题）

- [P1700 [USACO19OPEN] Milk Factory B](https://www.luogu.com.cn/problem/P1700) · 普及−
- [P1746 离开中山路](https://www.luogu.com.cn/problem/P1746) · 普及−
- [P1032 [NOIP 2002 提高组] 字串变换（疑似错题）](https://www.luogu.com.cn/problem/P1032) · 普及+/提高−
- [P1126 [CERC1996] 机器人搬重物](https://www.luogu.com.cn/problem/P1126) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1225 [CEOI 1999] 黑白棋游戏](https://www.luogu.com.cn/problem/P1225) · 普及+/提高−
- [P1514 [NOIP 2010 提高组] 引水入城](https://www.luogu.com.cn/problem/P1514) · 提高
- [P1710 地铁涨价](https://www.luogu.com.cn/problem/P1710) · 提高
- [P1822 魔法指纹](https://www.luogu.com.cn/problem/P1822) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高

**BFS：双向广搜**（10 题）

- [P1032 [NOIP 2002 提高组] 字串变换（疑似错题）](https://www.luogu.com.cn/problem/P1032) · 普及+/提高−
- [P1126 [CERC1996] 机器人搬重物](https://www.luogu.com.cn/problem/P1126) · 普及+/提高−
- [P1144 最短路计数](https://www.luogu.com.cn/problem/P1144) · 普及+/提高−
- [P1225 [CEOI 1999] 黑白棋游戏](https://www.luogu.com.cn/problem/P1225) · 普及+/提高−
- [P1514 [NOIP 2010 提高组] 引水入城](https://www.luogu.com.cn/problem/P1514) · 提高
- [P1710 地铁涨价](https://www.luogu.com.cn/problem/P1710) · 提高
- [P1822 魔法指纹](https://www.luogu.com.cn/problem/P1822) · 提高
- [P1930 [USACO3.3] 亚瑟王的宫殿](https://www.luogu.com.cn/problem/P1930) · 提高
- [P1979 [NOIP 2013 提高组] 华容道](https://www.luogu.com.cn/problem/P1979) · 提高+/省选−
- [P1232 [NOI2013] 树的计数](https://www.luogu.com.cn/problem/P1232) · 省选/NOI−

**BFS：A***（10 题）

- [P1139 单向双轨道](https://www.luogu.com.cn/problem/P1139) · 提高
- [P2324 [SCOI2005] 骑士精神](https://www.luogu.com.cn/problem/P2324) · 提高
- [P2534 [AHOI2012] 铁盘整理](https://www.luogu.com.cn/problem/P2534) · 提高
- [P2901 [USACO08MAR] Cow Jogging G](https://www.luogu.com.cn/problem/P2901) · 提高
- [P3032 [USACO11NOV] Binary Sudoku G](https://www.luogu.com.cn/problem/P3032) · 提高
- [P1120 [CERC 1995] 小木棍](https://www.luogu.com.cn/problem/P1120) · 提高
- [P1266 [BalticOI 2002] 速度限制](https://www.luogu.com.cn/problem/P1266) · 提高
- [P1526 [NOI2003] 智破连环阵](https://www.luogu.com.cn/problem/P1526) · NOI/NOI+/CTSC
- [P16188 [ZJOI2014] 2048](https://www.luogu.com.cn/problem/P16188) · NOI/NOI+/CTSC
- [P7558 [JOISC 2021] 曲芸飛行 (Day1)](https://www.luogu.com.cn/problem/P7558) · NOI/NOI+/CTSC

**DFS：连通性模型**（10 题）

- [P1030 [NOIP 2001 普及组] 求先序排列](https://www.luogu.com.cn/problem/P1030) · 普及−
- [P1036 [NOIP 2002 普及组] 选数](https://www.luogu.com.cn/problem/P1036) · 普及−
- [P1049 [NOIP 2001 普及组] 装箱问题](https://www.luogu.com.cn/problem/P1049) · 普及−
- [P1157 组合的输出](https://www.luogu.com.cn/problem/P1157) · 普及−
- [P1218 [USACO1.5] 特殊的质数肋骨 Superprime Rib](https://www.luogu.com.cn/problem/P1218) · 普及−
- [P1252 马拉松接力赛](https://www.luogu.com.cn/problem/P1252) · 普及−
- [P1294 高手去散步](https://www.luogu.com.cn/problem/P1294) · 普及−
- [P1644 跳马问题](https://www.luogu.com.cn/problem/P1644) · 普及−
- [B3625 迷宫寻路](https://www.luogu.com.cn/problem/B3625) · 普及−
- [B4292 [蓝桥杯青少年组省赛 2022] 路线](https://www.luogu.com.cn/problem/B4292) · 普及−

**DFS：搜索顺序**（10 题）

- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1043 [NOIP 2003 普及组] 数字游戏](https://www.luogu.com.cn/problem/P1043) · 普及+/提高−
- [P1239 计数器](https://www.luogu.com.cn/problem/P1239) · 普及+/提高−
- [P1092 [NOIP 2004 提高组] 虫食算](https://www.luogu.com.cn/problem/P1092) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1245 电话号码](https://www.luogu.com.cn/problem/P1245) · 提高
- [P1283 [ICPC 1999 Tehran R] 平板涂色](https://www.luogu.com.cn/problem/P1283) · 提高
- [P1312 [NOIP 2011 提高组] Mayan 游戏](https://www.luogu.com.cn/problem/P1312) · 提高
- [P1463 [POI 2001 R1 / ZJOI2006 / HAOI2007] 反素数](https://www.luogu.com.cn/problem/P1463) · 提高
- [P1477 [NOI2008] 假面舞会](https://www.luogu.com.cn/problem/P1477) · 提高

**DFS：剪枝与优化**（10 题）

- [P1559 运动员最佳匹配问题](https://www.luogu.com.cn/problem/P1559) · 提高
- [P1585 魔法阵](https://www.luogu.com.cn/problem/P1585) · 提高
- [P2236 [HNOI2002] 彩票](https://www.luogu.com.cn/problem/P2236) · 提高
- [P2258 [NOIP 2014 普及组] 子矩阵](https://www.luogu.com.cn/problem/P2258) · 提高
- [P2396 yyy loves Maths VII](https://www.luogu.com.cn/problem/P2396) · 提高
- [P2567 [SCOI2010] 幸运数字](https://www.luogu.com.cn/problem/P2567) · 提高
- [P3053 [USACO12OPEN] Unlocking Blocks S](https://www.luogu.com.cn/problem/P3053) · 提高
- [P3154 [CQOI2009] 循环赛](https://www.luogu.com.cn/problem/P3154) · 提高
- [B3791 [信息与未来 2023] 电路布线](https://www.luogu.com.cn/problem/B3791) · 提高
- [P3947 肝活动](https://www.luogu.com.cn/problem/P3947) · 提高

**DFS：迭代加深**（7 题）

- [P1374 进攻幽暗城](https://www.luogu.com.cn/problem/P1374) · 普及+/提高−
- [P2346 四子连棋](https://www.luogu.com.cn/problem/P2346) · 普及+/提高−
- [P10489 [IOI 1994] The Buses](https://www.luogu.com.cn/problem/P10489) · 普及+/提高−
- [P10494 [USACO02FEB] Power Hungry Cows](https://www.luogu.com.cn/problem/P10494) · 提高
- [P12431 [BalticOI 2025] Gingerbread](https://www.luogu.com.cn/problem/P12431) · 提高
- [P1763 埃及分数](https://www.luogu.com.cn/problem/P1763) · 提高+/省选−
- [P16188 [ZJOI2014] 2048](https://www.luogu.com.cn/problem/P16188) · NOI/NOI+/CTSC

**DFS：双向 DFS**（10 题）

- [P8906 [USACO22DEC] Breakdown P](https://www.luogu.com.cn/problem/P8906) · 提高+/省选−
- [P7105 「C.E.L.U-01」门禁](https://www.luogu.com.cn/problem/P7105) · 省选/NOI−
- [P12038 [USTCPC 2025] 送温暖](https://www.luogu.com.cn/problem/P12038) · 省选/NOI−
- [P12904 [NERC 2020] Equilibrium Point /\/\](https://www.luogu.com.cn/problem/P12904) · 省选/NOI−
- [P13673 [GCPC 2023] Highway Combinatorics](https://www.luogu.com.cn/problem/P13673) · 省选/NOI−
- [P13725 [GCPC 2024] Jigsaw Present](https://www.luogu.com.cn/problem/P13725) · 省选/NOI−
- [P15490 [IOI 2004] Polygon 多边形](https://www.luogu.com.cn/problem/P15490) · 省选/NOI−
- [B4299 [蓝桥杯青少年组国赛 2022] 路线](https://www.luogu.com.cn/problem/B4299) · NOI/NOI+/CTSC
- [P5972 [PA 2019] Desant](https://www.luogu.com.cn/problem/P5972) · NOI/NOI+/CTSC
- [P6962 [NEERC 2017] Knapsack Cryptosystem](https://www.luogu.com.cn/problem/P6962) · NOI/NOI+/CTSC

**DFS：IDA***（10 题）

- [P2775 机器人路径规划问题（疑似错题）](https://www.luogu.com.cn/problem/P2775) · 暂无评定
- [P3030 [USACO11NOV] Tile Exchanging S](https://www.luogu.com.cn/problem/P3030) · 普及
- [P10488 [BAPC 2006 资格赛] Booksort](https://www.luogu.com.cn/problem/P10488) · 普及+/提高−
- [P5507 机关](https://www.luogu.com.cn/problem/P5507) · 提高
- [P7271 [BalticOI 2002] Speed Limits (Day1)](https://www.luogu.com.cn/problem/P7271) · 提高
- [P1139 单向双轨道](https://www.luogu.com.cn/problem/P1139) · 提高
- [P2324 [SCOI2005] 骑士精神](https://www.luogu.com.cn/problem/P2324) · 提高
- [P2540 [NOIP 2015 提高组] 斗地主 加强版](https://www.luogu.com.cn/problem/P2540) · 省选/NOI−
- [P16188 [ZJOI2014] 2048](https://www.luogu.com.cn/problem/P16188) · NOI/NOI+/CTSC
- [P7558 [JOISC 2021] 曲芸飛行 (Day1)](https://www.luogu.com.cn/problem/P7558) · NOI/NOI+/CTSC

#### 图基础

**树与图存储（邻接表）**（10 题）

- [P5318 【深基18.例3】查找文献](https://www.luogu.com.cn/problem/P5318) · 普及−
- [P10109 [GESP202312 六级] 工作沟通](https://www.luogu.com.cn/problem/P10109) · 普及−
- [P10477 [NWERC 2003] Subway tree systems](https://www.luogu.com.cn/problem/P10477) · 普及
- [P10722 [GESP202406 六级] 二叉树](https://www.luogu.com.cn/problem/P10722) · 普及
- [P11280 「GFOI Round 2」Jom & Terry](https://www.luogu.com.cn/problem/P11280) · 普及
- [P14552 [ROI 2013 Day1] 乌拉尔冰球赛](https://www.luogu.com.cn/problem/P14552) · 普及
- [P17014 [GESP202606 七级] 染色](https://www.luogu.com.cn/problem/P17014) · 普及
- [P17459 [GESP202609 七级] 必经之路](https://www.luogu.com.cn/problem/P17459) · 普及
- [P1892 [BalticOI 2003] 团伙 (Day 2)](https://www.luogu.com.cn/problem/P1892) · 普及+/提高−
- [P5543 [USACO19FEB] The Great Revegetation S](https://www.luogu.com.cn/problem/P5543) · 普及+/提高−

**树与图遍历**（10 题）

- [B2169 树的深度优先遍历序列](https://www.luogu.com.cn/problem/B2169) · 普及−
- [B2170 树上结点深度](https://www.luogu.com.cn/problem/B2170) · 普及−
- [B2171 结点子树大小](https://www.luogu.com.cn/problem/B2171) · 普及−
- [B2172 树的广度优先遍历序列](https://www.luogu.com.cn/problem/B2172) · 普及−
- [B3642 二叉树的遍历](https://www.luogu.com.cn/problem/B3642) · 普及−
- [B4562 [合肥市小学组 2024 T4] 量子网络](https://www.luogu.com.cn/problem/B4562) · 普及−
- [P5908 猫猫和企鹅](https://www.luogu.com.cn/problem/P5908) · 普及−
- [P9872 [EC Final 2021] DFS Order](https://www.luogu.com.cn/problem/P9872) · 普及−
- [P11962 [GESP202503 六级] 树上漫步](https://www.luogu.com.cn/problem/P11962) · 普及−
- [P12343 [蓝桥杯 2025 省 AB/Python B 第二场] 树上寻宝](https://www.luogu.com.cn/problem/P12343) · 普及−

**拓扑排序**（10 题）

- [P1038 [NOIP 2003 提高组] 神经网络](https://www.luogu.com.cn/problem/P1038) · 普及+/提高−
- [P1073 [NOIP 2009 提高组] 最优贸易](https://www.luogu.com.cn/problem/P1073) · 普及+/提高−
- [P1685 游览](https://www.luogu.com.cn/problem/P1685) · 普及+/提高−
- [P1983 [NOIP 2013 普及组] 车站分级](https://www.luogu.com.cn/problem/P1983) · 普及+/提高−
- [P2169 正则表达式](https://www.luogu.com.cn/problem/P2169) · 普及+/提高−
- [P2656 采蘑菇](https://www.luogu.com.cn/problem/P2656) · 普及+/提高−
- [P2881 [USACO07MAR]      Ranking      the      Cows      G](https://www.luogu.com.cn/problem/P2881) · 普及+/提高−
- [P2899 [USACO08JAN] Cell Phone Network G](https://www.luogu.com.cn/problem/P2899) · 普及+/提高−
- [P3116 [USACO15JAN] Meeting Time S](https://www.luogu.com.cn/problem/P3116) · 普及+/提高−
- [P3243 [HNOI2015] 菜肴制作](https://www.luogu.com.cn/problem/P3243) · 普及+/提高−

#### 最短路

**单源最短路：建图方式**（10 题）

- [P1027 [NOIP 2001 提高组] Car 的旅行路线](https://www.luogu.com.cn/problem/P1027) · 普及+/提高−
- [P1078 [NOIP 2012 普及组] 文化之旅（疑似错题）](https://www.luogu.com.cn/problem/P1078) · 普及+/提高−
- [P1119 灾后重建](https://www.luogu.com.cn/problem/P1119) · 普及+/提高−
- [P1133 教主的花园](https://www.luogu.com.cn/problem/P1133) · 普及+/提高−
- [P1354 [ICPC 1996 Mid-Central R] 房间最短路问题](https://www.luogu.com.cn/problem/P1354) · 普及+/提高−
- [P1462 通往奥格瑞玛的道路](https://www.luogu.com.cn/problem/P1462) · 普及+/提高−
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1772 [ZJOI2006] 物流运输](https://www.luogu.com.cn/problem/P1772) · 提高
- [P1813 拯救小 tim](https://www.luogu.com.cn/problem/P1813) · 提高
- [P1841 [JSOI2007] 重要的城市](https://www.luogu.com.cn/problem/P1841) · 提高

**单源最短路：综合应用**（10 题）

- [P1280 [CHCI 2002 National Competition #2 Juniors] 尼克的任务](https://www.luogu.com.cn/problem/P1280) · 普及
- [P1339 [USACO09OCT] Heat Wave G](https://www.luogu.com.cn/problem/P1339) · 普及
- [P1342 [CERC1998] 请柬](https://www.luogu.com.cn/problem/P1342) · 普及
- [P1529 [USACO2.4] 回家 Bessie Come Home](https://www.luogu.com.cn/problem/P1529) · 普及
- [P1576 最小花费](https://www.luogu.com.cn/problem/P1576) · 普及
- [P1629 邮递员送信](https://www.luogu.com.cn/problem/P1629) · 普及
- [P1522 [USACO2.4] 牛的旅行 Cow Tours](https://www.luogu.com.cn/problem/P1522) · 普及+/提高−
- [P1608 路径统计](https://www.luogu.com.cn/problem/P1608) · 普及+/提高−
- [P1875 佳佳的魔法药水【数据有误】](https://www.luogu.com.cn/problem/P1875) · 普及+/提高−
- [P1261 [CERC2002] 服务器储存信息问题](https://www.luogu.com.cn/problem/P1261) · 省选/NOI−

**单源最短路：扩展应用**（10 题）

- [P1359 租用游艇](https://www.luogu.com.cn/problem/P1359) · 普及−
- [P1796 汤姆斯的天堂梦](https://www.luogu.com.cn/problem/P1796) · 普及−
- [P1656 炸铁路](https://www.luogu.com.cn/problem/P1656) · 普及
- [P1690 贪婪的 Copy](https://www.luogu.com.cn/problem/P1690) · 普及
- [P1744 采购特价商品](https://www.luogu.com.cn/problem/P1744) · 普及
- [P1821 [USACO07FEB] Cow Party S](https://www.luogu.com.cn/problem/P1821) · 普及
- [P1828 [USACO3.2] 香甜的黄油 Sweet Butter](https://www.luogu.com.cn/problem/P1828) · 普及
- [P1938 [USACO09NOV] Job Hunt S](https://www.luogu.com.cn/problem/P1938) · 普及
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1261 [CERC2002] 服务器储存信息问题](https://www.luogu.com.cn/problem/P1261) · 省选/NOI−

**Floyd 算法及变形**（10 题）

- [P2047 [NOI2007] 社交网络](https://www.luogu.com.cn/problem/P2047) · 普及+/提高−
- [P2835 刻录光盘](https://www.luogu.com.cn/problem/P2835) · 普及+/提高−
- [P2886 [USACO07NOV] Cow Relays G](https://www.luogu.com.cn/problem/P2886) · 普及+/提高−
- [P5096 [USACO04OPEN] Cave Cows 1](https://www.luogu.com.cn/problem/P5096) · 普及+/提高−
- [P1850 [NOIP 2016 提高组] 换教室](https://www.luogu.com.cn/problem/P1850) · 提高
- [P2966 [USACO09DEC] Cow Toll Paths G](https://www.luogu.com.cn/problem/P2966) · 提高
- [P5839 [USACO19DEC] Moortal Cowmbat G](https://www.luogu.com.cn/problem/P5839) · 提高
- [P10339 [THUSC 2019] 补给计划](https://www.luogu.com.cn/problem/P10339) · 提高
- [P10927 [CEOI 1999] Sightseeing trip](https://www.luogu.com.cn/problem/P10927) · 提高
- [P3530 [POI 2012] FES-Festival](https://www.luogu.com.cn/problem/P3530) · 提高+/省选−

**SPFA 求负环**（10 题）

- [P2850 [USACO06DEC] Wormholes G](https://www.luogu.com.cn/problem/P2850) · 普及
- [P3385 【模板】负环](https://www.luogu.com.cn/problem/P3385) · 普及
- [P6175 无向图的最小环问题](https://www.luogu.com.cn/problem/P6175) · 普及
- [P2136 拉近距离](https://www.luogu.com.cn/problem/P2136) · 普及+/提高−
- [P2868 [USACO07DEC] Sightseeing Cows G](https://www.luogu.com.cn/problem/P2868) · 提高
- [P14038 [PAIO 2025] Adventure Plan](https://www.luogu.com.cn/problem/P14038) · 提高
- [P7624 [AHOI2021初中组] 地铁](https://www.luogu.com.cn/problem/P7624) · 提高+/省选−
- [P3288 [SCOI2014] 方伯伯运椰子](https://www.luogu.com.cn/problem/P3288) · 省选/NOI−
- [P10044 [CCPC 2023 北京市赛] 最小环](https://www.luogu.com.cn/problem/P10044) · 省选/NOI−
- [P3208 [HNOI2010] 矩阵](https://www.luogu.com.cn/problem/P3208) · NOI/NOI+/CTSC

**差分约束**（10 题）

- [P3275 [SCOI2011] 糖果](https://www.luogu.com.cn/problem/P3275) · 提高
- [P4578 [FJOI2018] 所罗门王的宝藏](https://www.luogu.com.cn/problem/P4578) · 提高
- [P4926 [1007] 倍杀测量者](https://www.luogu.com.cn/problem/P4926) · 提高+/省选−
- [P12976 受力分析 Force](https://www.luogu.com.cn/problem/P12976) · 提高+/省选−
- [P2474 [SCOI2008] 天平](https://www.luogu.com.cn/problem/P2474) · 省选/NOI−
- [P3084 [USACO13OPEN] Photo G](https://www.luogu.com.cn/problem/P3084) · 省选/NOI−
- [P5532 [CCO 2019] Sirtet](https://www.luogu.com.cn/problem/P5532) · 省选/NOI−
- [P7515 [省选联考 2021 A 卷] 矩阵游戏](https://www.luogu.com.cn/problem/P7515) · 省选/NOI−
- [P11427 [清华集训 2024] 绝顶之战](https://www.luogu.com.cn/problem/P11427) · 省选/NOI−
- [P17588 UTVPI](https://www.luogu.com.cn/problem/P17588) · 省选/NOI−

#### 最小生成树

**最小生成树：典型应用**（10 题）

- [P1370 Charlie 的云笔记序列](https://www.luogu.com.cn/problem/P1370) · 提高
- [P2573 [SCOI2012] 滑雪](https://www.luogu.com.cn/problem/P2573) · 提高
- [P2632 Explorer](https://www.luogu.com.cn/problem/P2632) · 提高
- [P3104 [USACO14MAR] Counting Friends G](https://www.luogu.com.cn/problem/P3104) · 提高
- [P3141 [USACO16FEB] Fenced In P](https://www.luogu.com.cn/problem/P3141) · 提高
- [P2245 星际导航](https://www.luogu.com.cn/problem/P2245) · 提高
- [P3101 [USACO14JAN] Ski Course Rating G](https://www.luogu.com.cn/problem/P3101) · 提高
- [P4616 [COCI 2017/2018 #5] Pictionary](https://www.luogu.com.cn/problem/P4616) · 提高
- [P9235 [蓝桥杯 2023 省 A] 网络稳定性](https://www.luogu.com.cn/problem/P9235) · 提高
- [P9638 「yyOI R1」youyou 的军训](https://www.luogu.com.cn/problem/P9638) · 提高

**最小生成树：扩展应用**（10 题）

- [P2619 [国家集训队] Tree I](https://www.luogu.com.cn/problem/P2619) · 提高+/省选−
- [P2076 曼哈顿距离最小生成树](https://www.luogu.com.cn/problem/P2076) · 省选/NOI−
- [P2792 [JSOI2008] 小店购物](https://www.luogu.com.cn/problem/P2792) · 省选/NOI−
- [P3037 [USACO11DEC] Simplifying the Farm G](https://www.luogu.com.cn/problem/P3037) · 省选/NOI−
- [P3249 [HNOI2016] 矿区](https://www.luogu.com.cn/problem/P3249) · 省选/NOI−
- [P3264 [JLOI2015] 管道连接](https://www.luogu.com.cn/problem/P3264) · 省选/NOI−
- [P3280 [SCOI2013] 摩托车交易](https://www.luogu.com.cn/problem/P3280) · 省选/NOI−
- [P3317 [SDOI2014] 重建](https://www.luogu.com.cn/problem/P3317) · 省选/NOI−
- [P3639 [APIO2013] 道路费用](https://www.luogu.com.cn/problem/P3639) · 省选/NOI−
- [P3665 [USACO17OPEN] Switch Grass P](https://www.luogu.com.cn/problem/P3665) · 省选/NOI−

#### 二分图

**染色法**（10 题）

- [P1407 [国家集训队] 稳定婚姻](https://www.luogu.com.cn/problem/P1407) · 提高
- [P2055 [ZJOI2009] 假期的宿舍](https://www.luogu.com.cn/problem/P2055) · 提高
- [P2417 [SEERC 2000] 课程](https://www.luogu.com.cn/problem/P2417) · 提高
- [P2457 [SDOI2006] 仓库管理员的烦恼](https://www.luogu.com.cn/problem/P2457) · 提高
- [P2526 [SHOI2001] 小狗散步](https://www.luogu.com.cn/problem/P2526) · 提高
- [P2825 [HEOI2016/TJOI2016] 游戏](https://www.luogu.com.cn/problem/P2825) · 提高
- [P3033 [USACO11NOV] Cow Steeplechase G](https://www.luogu.com.cn/problem/P3033) · 提高
- [P1129 [ZJOI2007] 矩阵游戏](https://www.luogu.com.cn/problem/P1129) · 提高+/省选−
- [P1155 [NOIP 2008 提高组] 双栈排序](https://www.luogu.com.cn/problem/P1155) · 提高+/省选−
- [P1285 [NEERC 2001] 队员分组](https://www.luogu.com.cn/problem/P1285) · 提高+/省选−

**匈牙利算法**（10 题）

- [P1640 [SCOI2010] 连续攻击游戏](https://www.luogu.com.cn/problem/P1640) · 普及+/提高−
- [P1894 [USACO4.2] 完美的牛栏The Perfect Stall](https://www.luogu.com.cn/problem/P1894) · 普及+/提高−
- [P2071 座位安排](https://www.luogu.com.cn/problem/P2071) · 普及+/提高−
- [P2319 [HNOI2006] 超级英雄](https://www.luogu.com.cn/problem/P2319) · 普及+/提高−
- [P2756 飞行员配对方案问题](https://www.luogu.com.cn/problem/P2756) · 普及+/提高−
- [P3386 【模板】二分图最大匹配](https://www.luogu.com.cn/problem/P3386) · 普及+/提高−
- [B3605 [图论与代数结构 401] 二分图匹配](https://www.luogu.com.cn/problem/B3605) · 普及+/提高−
- [P2065 [TJOI2011] 卡片](https://www.luogu.com.cn/problem/P2065) · 提高+/省选−
- [P2763 试题库问题](https://www.luogu.com.cn/problem/P2763) · 提高+/省选−
- [P3355 骑士共存问题](https://www.luogu.com.cn/problem/P3355) · 提高+/省选−

**二分图匹配**（10 题）

- [P4258 [WC2016] 挑战NPC](https://www.luogu.com.cn/problem/P4258) · 省选/NOI−
- [P6113 【模板】一般图最大匹配](https://www.luogu.com.cn/problem/P6113) · 省选/NOI−
- [P1263 [CEOI 2002] Royal guards](https://www.luogu.com.cn/problem/P1263) · 省选/NOI−
- [P1402 酒店之王](https://www.luogu.com.cn/problem/P1402) · 省选/NOI−
- [P1963 [NOI2009] 变换序列](https://www.luogu.com.cn/problem/P1963) · 省选/NOI−
- [P2172 [国家集训队] 部落战争](https://www.luogu.com.cn/problem/P2172) · 省选/NOI−
- [P2175 小Z的游戏分队](https://www.luogu.com.cn/problem/P2175) · 省选/NOI−
- [P2423 [HEOI2012] 朋友圈](https://www.luogu.com.cn/problem/P2423) · 省选/NOI−
- [P2445 [SDOI2005] 动物园](https://www.luogu.com.cn/problem/P2445) · 省选/NOI−
- [P2499 [SDOI2012] 象棋](https://www.luogu.com.cn/problem/P2499) · 省选/NOI−

#### 图论进阶

**最近公共祖先 LCA**（10 题）

- [P2597 [ZJOI2012] 灾难](https://www.luogu.com.cn/problem/P2597) · 提高+/省选−
- [P2633 Count on a tree](https://www.luogu.com.cn/problem/P2633) · 提高+/省选−
- [P2934 [USACO09JAN] Safe Travel G](https://www.luogu.com.cn/problem/P2934) · 提高+/省选−
- [P3533 [POI 2012] RAN-Rendezvous](https://www.luogu.com.cn/problem/P3533) · 提高+/省选−
- [P1852 [国家集训队] 跳跳棋](https://www.luogu.com.cn/problem/P1852) · 省选/NOI−
- [P2495 【模板】虚树 / [SDOI2011] 消耗战](https://www.luogu.com.cn/problem/P2495) · 省选/NOI−
- [P3233 [HNOI2014] 世界树](https://www.luogu.com.cn/problem/P3233) · 省选/NOI−
- [P3320 [SDOI2015] 寻宝游戏](https://www.luogu.com.cn/problem/P3320) · 省选/NOI−
- [P4069 [SDOI2016] 游戏](https://www.luogu.com.cn/problem/P4069) · 省选/NOI−
- [P4211 [LNOI2014] LCA](https://www.luogu.com.cn/problem/P4211) · 省选/NOI−

**有向图强连通分量 SCC**（10 题）

- [P3731 [HAOI2017] 新型城市化](https://www.luogu.com.cn/problem/P3731) · 省选/NOI−
- [P4126 [AHOI2009] 最小割](https://www.luogu.com.cn/problem/P4126) · 省选/NOI−
- [P4436 [HNOI/AHOI2018] 游戏](https://www.luogu.com.cn/problem/P4436) · 省选/NOI−
- [P4637 [SHOI2011] 扫雷机器人](https://www.luogu.com.cn/problem/P4637) · 省选/NOI−
- [P4716 【模板】最小树形图](https://www.luogu.com.cn/problem/P4716) · 省选/NOI−
- [P4835 [JSOI2014] 学生选课](https://www.luogu.com.cn/problem/P4835) · 省选/NOI−
- [P5241 序列](https://www.luogu.com.cn/problem/P5241) · 省选/NOI−
- [P7422 「PMOI-2」城市](https://www.luogu.com.cn/problem/P7422) · 省选/NOI−
- [P9150 邮箱题](https://www.luogu.com.cn/problem/P9150) · 省选/NOI−
- [P1173 [NOI2016] 网格](https://www.luogu.com.cn/problem/P1173) · 省选/NOI−

**无向图双连通分量 BCC**（10 题）

- [P4082 [USACO17DEC] Push a Box P](https://www.luogu.com.cn/problem/P4082) · 省选/NOI−
- [P4214 [CERC2015] Juice Junctions](https://www.luogu.com.cn/problem/P4214) · 省选/NOI−
- [P4606 [SDOI2018] 战略游戏](https://www.luogu.com.cn/problem/P4606) · 省选/NOI−
- [P9760 [COCI 2022/2023 #3] Skrivača](https://www.luogu.com.cn/problem/P9760) · 省选/NOI−
- [P9829 [ICPC 2020 Shanghai R] Traveling Merchant](https://www.luogu.com.cn/problem/P9829) · 省选/NOI−
- [P10674 【MX-S1-T3】电动力学](https://www.luogu.com.cn/problem/P10674) · 省选/NOI−
- [P11102 [ROI 2022] 搬货 (Day 2)](https://www.luogu.com.cn/problem/P11102) · 省选/NOI−
- [P11852 [TOIP 2023] 公路](https://www.luogu.com.cn/problem/P11852) · 省选/NOI−
- [P12584 「KTSC 2019 R1」产油国](https://www.luogu.com.cn/problem/P12584) · 省选/NOI−
- [P12746 [POI 2016 R3] 非凡旅行 Amusing journeys](https://www.luogu.com.cn/problem/P12746) · 省选/NOI−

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

- [P1231 教辅的组成](https://www.luogu.com.cn/problem/P1231) · 省选/NOI−
- [P1251 餐巾计划问题](https://www.luogu.com.cn/problem/P1251) · 省选/NOI−
- [P1264 [ICPC 2002 Taejon R] K-联赛](https://www.luogu.com.cn/problem/P1264) · 省选/NOI−
- [P1646 [国家集训队] happiness](https://www.luogu.com.cn/problem/P1646) · 省选/NOI−
- [P1791 [国家集训队] 人员雇佣](https://www.luogu.com.cn/problem/P1791) · 省选/NOI−
- [P2045 方格取数加强版](https://www.luogu.com.cn/problem/P2045) · 省选/NOI−
- [P2050 [NOI2012] 美食节](https://www.luogu.com.cn/problem/P2050) · 省选/NOI−
- [P2053 [SCOI2007] 修车](https://www.luogu.com.cn/problem/P2053) · 省选/NOI−
- [P2223 [HNOI2001] 软件开发](https://www.luogu.com.cn/problem/P2223) · 省选/NOI−
- [P2469 [SDOI2010] 星际竞速](https://www.luogu.com.cn/problem/P2469) · 省选/NOI−

**最大流：二分图匹配、上下界、多源汇、拆点**（10 题）

- [P2570 [ZJOI2010] 贪吃的老鼠](https://www.luogu.com.cn/problem/P2570) · 省选/NOI−
- [P2604 [ZJOI2010] 网络扩容](https://www.luogu.com.cn/problem/P2604) · 省选/NOI−
- [P2754 [CTSC1999] 家园 / 星际转移问题](https://www.luogu.com.cn/problem/P2754) · 省选/NOI−
- [P2762 太空飞行计划问题](https://www.luogu.com.cn/problem/P2762) · 省选/NOI−
- [P2764 最小路径覆盖问题](https://www.luogu.com.cn/problem/P2764) · 省选/NOI−
- [P2770 航空路线问题](https://www.luogu.com.cn/problem/P2770) · 省选/NOI−
- [P2774 方格取数问题](https://www.luogu.com.cn/problem/P2774) · 省选/NOI−
- [P2805 [NOI2009] 植物大战僵尸](https://www.luogu.com.cn/problem/P2805) · 省选/NOI−
- [P2823 时间表](https://www.luogu.com.cn/problem/P2823) · 省选/NOI−
- [P2857 [USACO06FEB] Steady Cow Assignment G](https://www.luogu.com.cn/problem/P2857) · 省选/NOI−

**最小割：模板与直接应用**（10 题）

- [P1361 小M的作物](https://www.luogu.com.cn/problem/P1361) · 提高+/省选−
- [P2046 [NOI2010] 海拔](https://www.luogu.com.cn/problem/P2046) · 省选/NOI−
- [P2944 [USACO09MAR] Earthquake Damage 2 G](https://www.luogu.com.cn/problem/P2944) · 省选/NOI−
- [P3227 [HNOI2013] 切糕](https://www.luogu.com.cn/problem/P3227) · 省选/NOI−
- [P3260 [JLOI2014] 镜面通道](https://www.luogu.com.cn/problem/P3260) · 省选/NOI−
- [P3308 [SDOI2014] LIS](https://www.luogu.com.cn/problem/P3308) · 省选/NOI−
- [P3329 [ZJOI2011] 最小割](https://www.luogu.com.cn/problem/P3329) · 省选/NOI−
- [P3410 拍照](https://www.luogu.com.cn/problem/P3410) · 省选/NOI−
- [P3749 [六省联考 2017] 寿司餐厅](https://www.luogu.com.cn/problem/P3749) · 省选/NOI−
- [P3866 [TJOI2009] 战争游戏](https://www.luogu.com.cn/problem/P3866) · 省选/NOI−

**最小割：闭合图、密度子图、覆盖集、独立集**（10 题）

- [P3872 [TJOI2010] 电影迷](https://www.luogu.com.cn/problem/P3872) · 省选/NOI−
- [P3973 [TJOI2015] 线性代数](https://www.luogu.com.cn/problem/P3973) · 省选/NOI−
- [P4001 [ICPC 2006 Beijing R] 狼抓兔子](https://www.luogu.com.cn/problem/P4001) · 省选/NOI−
- [P4123 [CQOI2016] 不同的最小割](https://www.luogu.com.cn/problem/P4123) · 省选/NOI−
- [P4174 [NOI2006] 最大获利](https://www.luogu.com.cn/problem/P4174) · 省选/NOI−
- [P4177 [CEOI 2008] order](https://www.luogu.com.cn/problem/P4177) · 省选/NOI−
- [P4210 土地划分](https://www.luogu.com.cn/problem/P4210) · 省选/NOI−
- [P4313 文理分科](https://www.luogu.com.cn/problem/P4313) · 省选/NOI−
- [P4412 [SHOI2004] 最小生成树](https://www.luogu.com.cn/problem/P4412) · 省选/NOI−
- [P4474 王者之剑](https://www.luogu.com.cn/problem/P4474) · 省选/NOI−

**费用流：模板与直接应用**（10 题）

- [P2488 [SDOI2011] 工作安排](https://www.luogu.com.cn/problem/P2488) · 省选/NOI−
- [P2974 [USACO10HOL] Cow War G](https://www.luogu.com.cn/problem/P2974) · 省选/NOI−
- [P3159 [CQOI2012] 交换棋子](https://www.luogu.com.cn/problem/P3159) · 省选/NOI−
- [P3296 [SDOI2013] 刺客信条](https://www.luogu.com.cn/problem/P3296) · 省选/NOI−
- [P3356 火星探险问题](https://www.luogu.com.cn/problem/P3356) · 省选/NOI−
- [P3357 最长 k 可重线段集问题](https://www.luogu.com.cn/problem/P3357) · 省选/NOI−
- [P3358 最长 k 可重区间集问题](https://www.luogu.com.cn/problem/P3358) · 省选/NOI−
- [P3440 [POI 2006] SZK-Schools](https://www.luogu.com.cn/problem/P3440) · 省选/NOI−
- [P3529 [POI 2011] PRO-Programming Contest](https://www.luogu.com.cn/problem/P3529) · 省选/NOI−
- [P3705 [SDOI2017] 新生舞会](https://www.luogu.com.cn/problem/P3705) · 省选/NOI−

**费用流：最优匹配、最大权不相交路径、网格图、上下界**（10 题）

- [P3965 [TJOI2013] 循环格](https://www.luogu.com.cn/problem/P3965) · 省选/NOI−
- [P3967 [TJOI2014] 匹配](https://www.luogu.com.cn/problem/P3967) · 省选/NOI−
- [P3980 [NOI2008] 志愿者招募](https://www.luogu.com.cn/problem/P3980) · 省选/NOI−
- [P4012 深海机器人问题](https://www.luogu.com.cn/problem/P4012) · 省选/NOI−
- [P4043 [AHOI2014/JSOI2014] 支线剧情](https://www.luogu.com.cn/problem/P4043) · 省选/NOI−
- [P4134 [BJOI2012] 连连看](https://www.luogu.com.cn/problem/P4134) · 省选/NOI−
- [P4142 洞穴遇险](https://www.luogu.com.cn/problem/P4142) · 省选/NOI−
- [P4209 学习小组](https://www.luogu.com.cn/problem/P4209) · 省选/NOI−
- [P4311 士兵占领](https://www.luogu.com.cn/problem/P4311) · 省选/NOI−
- [P4452 [国家集训队] 航班安排](https://www.luogu.com.cn/problem/P4452) · 省选/NOI−

#### 图论其他专题

**2-SAT**（10 题）

- [P3513 [POI 2011] KON-Conspiracy](https://www.luogu.com.cn/problem/P3513) · 提高+/省选−
- [P3825 [NOI2017] 游戏](https://www.luogu.com.cn/problem/P3825) · 提高+/省选−
- [P3209 [HNOI2010] 平面图判定](https://www.luogu.com.cn/problem/P3209) · 省选/NOI−
- [P5297 [北京省选集训2019] 完美塔防](https://www.luogu.com.cn/problem/P5297) · 省选/NOI−
- [P6378 [PA 2010] Riddle](https://www.luogu.com.cn/problem/P6378) · 省选/NOI−
- [P6898 [ICPC 2014 WF] Metal Processing Plant](https://www.luogu.com.cn/problem/P6898) · 省选/NOI−
- [P6965 [NEERC 2016] Binary Code](https://www.luogu.com.cn/problem/P6965) · 省选/NOI−
- [P7477 「C.E.L.U-02」划分可重集](https://www.luogu.com.cn/problem/P7477) · 省选/NOI−
- [P13173 [GCJ 2017 #2] Beaming With Joy](https://www.luogu.com.cn/problem/P13173) · 省选/NOI−
- [P13583 [NWRRC 2023] Colorful Village](https://www.luogu.com.cn/problem/P13583) · 省选/NOI−

**朱刘算法**（10 题）

- [P1194 买礼物](https://www.luogu.com.cn/problem/P1194) · 普及
- [P1546 [USACO3.1] 最短网络 Agri-Net](https://www.luogu.com.cn/problem/P1546) · 普及
- [P1547 [USACO05MAR] Out of Hay S](https://www.luogu.com.cn/problem/P1547) · 普及
- [P1265 公路修建](https://www.luogu.com.cn/problem/P1265) · 普及+/提高−
- [P1340 [IOI 2003] 兽径管理](https://www.luogu.com.cn/problem/P1340) · 普及+/提高−
- [P2323 [HNOI2006] 公路修建问题](https://www.luogu.com.cn/problem/P2323) · 普及+/提高−
- [P2700 逐个击破](https://www.luogu.com.cn/problem/P2700) · 普及+/提高−
- [P2916 [USACO08NOV] Cheering up the Cow G](https://www.luogu.com.cn/problem/P2916) · 普及+/提高−
- [P3073 [USACO13FEB] Tractor S](https://www.luogu.com.cn/problem/P3073) · 普及+/提高−
- [P3623 [APIO2008] 免费道路](https://www.luogu.com.cn/problem/P3623) · 普及+/提高−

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

### 4 数学知识（220 题）

#### 数论

**筛质数**（10 题）

- [P1069 [NOIP 2009 普及组] 细胞分裂](https://www.luogu.com.cn/problem/P1069) · 普及+/提高−
- [P1621 集合](https://www.luogu.com.cn/problem/P1621) · 普及+/提高−
- [P2092 数字游戏](https://www.luogu.com.cn/problem/P2092) · 普及+/提高−
- [P2359 三素数数](https://www.luogu.com.cn/problem/P2359) · 普及+/提高−
- [P2441 角色属性树](https://www.luogu.com.cn/problem/P2441) · 普及+/提高−
- [P3927 SAC E#1 - 一道中档题 Factorial](https://www.luogu.com.cn/problem/P3927) · 普及+/提高−
- [P4446 [AHOI2018初中组] 根式化简](https://www.luogu.com.cn/problem/P4446) · 普及+/提高−
- [P4752 Divided Prime](https://www.luogu.com.cn/problem/P4752) · 普及+/提高−
- [P4900 食堂](https://www.luogu.com.cn/problem/P4900) · 普及+/提高−
- [P2398 GCD SUM](https://www.luogu.com.cn/problem/P2398) · 提高

**分解质因数**（10 题）

- [P1835 素数密度](https://www.luogu.com.cn/problem/P1835) · 普及
- [P1865 A % B Problem](https://www.luogu.com.cn/problem/P1865) · 普及
- [P1871 对撞机](https://www.luogu.com.cn/problem/P1871) · 普及
- [P1857 质数取石子](https://www.luogu.com.cn/problem/P1857) · 普及+/提高−
- [P18103 [CCPC 2026 长春站] 余镜](https://www.luogu.com.cn/problem/P18103) · 普及+/提高−
- [P2158 [SDOI2008] 仪仗队](https://www.luogu.com.cn/problem/P2158) · 提高
- [P2291 [PA 2011] Prime prime power 质数的质数次方](https://www.luogu.com.cn/problem/P2291) · 提高
- [P2350 [HAOI2012] 外星人](https://www.luogu.com.cn/problem/P2350) · 提高
- [P2485 [SDOI2011] 计算器](https://www.luogu.com.cn/problem/P2485) · 提高
- [P2568 GCD](https://www.luogu.com.cn/problem/P2568) · 提高

**约数个数与约数**（10 题）

- [P1414 又是毕业季II](https://www.luogu.com.cn/problem/P1414) · 普及+/提高−
- [P3166 [CQOI2014] 数三角形](https://www.luogu.com.cn/problem/P3166) · 普及+/提高−
- [B4221 [常州市赛 2023] 红绿灯](https://www.luogu.com.cn/problem/B4221) · 普及+/提高−
- [P6523 「Wdoi-1」加密通信](https://www.luogu.com.cn/problem/P6523) · 普及+/提高−
- [P6659 [POI 2019/2020 R1] Najmniejsza wspólna wielokrotność / 最小公倍数](https://www.luogu.com.cn/problem/P6659) · 普及+/提高−
- [P8926 「GMOI R1-T3」Number Pair](https://www.luogu.com.cn/problem/P8926) · 普及+/提高−
- [P9759 [COCI 2022/2023 #3] Bomboni](https://www.luogu.com.cn/problem/P9759) · 普及+/提高−
- [P11753 [COCI 2024/2025 #5] 塔楼 / Tornjevi](https://www.luogu.com.cn/problem/P11753) · 普及+/提高−
- [P1306 斐波那契公约数](https://www.luogu.com.cn/problem/P1306) · 提高
- [P1447 [NOI2010] 能量采集](https://www.luogu.com.cn/problem/P1447) · 提高

**欧拉函数**（10 题）

- [P1390 公约数的和](https://www.luogu.com.cn/problem/P1390) · 提高
- [P1405 苦恼的小明](https://www.luogu.com.cn/problem/P1405) · 提高
- [P2303 [SDOI2012] Longge 的问题](https://www.luogu.com.cn/problem/P2303) · 提高
- [P3601 签到题](https://www.luogu.com.cn/problem/P3601) · 提高
- [P4388 付公主的矩形](https://www.luogu.com.cn/problem/P4388) · 提高
- [P5091 【模板】扩展欧拉定理](https://www.luogu.com.cn/problem/P5091) · 提高
- [P8670 [蓝桥杯 2018 国 B] 矩阵求和](https://www.luogu.com.cn/problem/P8670) · 提高
- [P10496 [ICPC-Hefei 2008 Online] The Luckiest Number](https://www.luogu.com.cn/problem/P10496) · 提高
- [P12272 [蓝桥杯 2024 国 Python B] 全 X 数](https://www.luogu.com.cn/problem/P12272) · 提高
- [P12620 [ICPC 2025 NAC] A Totient Quotient](https://www.luogu.com.cn/problem/P12620) · 提高

**快速幂**（10 题）

- [P1609 最小回文数](https://www.luogu.com.cn/problem/P1609) · 普及
- [P1082 [NOIP 2012 提高组] 同余方程](https://www.luogu.com.cn/problem/P1082) · 普及+/提高−
- [P2174 小Z的神奇数列](https://www.luogu.com.cn/problem/P2174) · 普及+/提高−
- [P2613 【模板】有理数取余](https://www.luogu.com.cn/problem/P2613) · 普及+/提高−
- [P4193 数字](https://www.luogu.com.cn/problem/P4193) · 普及+/提高−
- [P5431 【模板】模意义下的乘法逆元 2](https://www.luogu.com.cn/problem/P5431) · 普及+/提高−
- [P7229 [COCI 2015/2016 #3] SLON](https://www.luogu.com.cn/problem/P7229) · 普及+/提高−
- [P7281 [COCI 2020/2021 #4] Vepar](https://www.luogu.com.cn/problem/P7281) · 普及+/提高−
- [P1495 【模板】中国剩余定理（CRT）/ 曹冲养猪](https://www.luogu.com.cn/problem/P1495) · 提高
- [P1516 [ZJOI2002] 青蛙的约会](https://www.luogu.com.cn/problem/P1516) · 提高

**扩展欧几里得算法**（10 题）

- [P1292 倒酒](https://www.luogu.com.cn/problem/P1292) · 普及+/提高−
- [P2054 [AHOI2005] 洗牌](https://www.luogu.com.cn/problem/P2054) · 提高
- [P2421 [NOI2002] 荒岛野人](https://www.luogu.com.cn/problem/P2421) · 提高
- [P3409 值日班长值周班长](https://www.luogu.com.cn/problem/P3409) · 提高
- [P3868 [TJOI2009] 猜数字](https://www.luogu.com.cn/problem/P3868) · 提高
- [P3986 斐波那契数列](https://www.luogu.com.cn/problem/P3986) · 提高
- [P4031 [Code+#2] 可做题2](https://www.luogu.com.cn/problem/P4031) · 提高
- [P4777 【模板】扩展中国剩余定理（EXCRT）](https://www.luogu.com.cn/problem/P4777) · 提高
- [P5656 【模板】二元一次不定方程 (exgcd)](https://www.luogu.com.cn/problem/P5656) · 提高
- [P17361 [ECNA 2024] Marching Orders](https://www.luogu.com.cn/problem/P17361) · 提高

**同余**（10 题）

- [P3951 [NOIP 2017 提高组] 小凯的疑惑](https://www.luogu.com.cn/problem/P3951) · 普及
- [P4549 【模板】裴蜀定理](https://www.luogu.com.cn/problem/P4549) · 普及
- [P12952 [GCJ Farewell Round #2] Intruder Outsmarting](https://www.luogu.com.cn/problem/P12952) · 普及+/提高−
- [P13403 [GCJ 2010 #3] De-RNG-ed](https://www.luogu.com.cn/problem/P13403) · 普及+/提高−
- [P2231 [HNOI2002] 跳蚤](https://www.luogu.com.cn/problem/P2231) · 提高
- [P14978 [USACO26JAN1] Mooclear Reactor S](https://www.luogu.com.cn/problem/P14978) · 提高
- [P4774 [NOI2018] 屠龙勇士](https://www.luogu.com.cn/problem/P4774) · 提高+/省选−
- [P17070 [ICPC 2017 Shenyang R] Heron and His Triangle](https://www.luogu.com.cn/problem/P17070) · 提高+/省选−
- [P7779 『JROI-2 / Stoi2039』等你下课](https://www.luogu.com.cn/problem/P7779) · 省选/NOI−
- [P8380 Two Hypercubes](https://www.luogu.com.cn/problem/P8380) · 省选/NOI−

**中国剩余定理 CRT**（10 题）

- [P12364 [蓝桥杯 2022 省 Python B] 寻找整数](https://www.luogu.com.cn/problem/P12364) · 普及+/提高−
- [P4861 按钮](https://www.luogu.com.cn/problem/P4861) · 提高
- [P8060 [POI 2003] Sums](https://www.luogu.com.cn/problem/P8060) · 提高
- [P8178 「EZEC-11」Sequence](https://www.luogu.com.cn/problem/P8178) · 提高
- [P8961 「WHOI-4」ggcd](https://www.luogu.com.cn/problem/P8961) · 提高
- [P13107 [GCJ 2019 #1A] Golf Gophers](https://www.luogu.com.cn/problem/P13107) · 提高
- [P2183 [国家集训队] 礼物](https://www.luogu.com.cn/problem/P2183) · 省选/NOI−
- [P2284 [HNOI2003] 密室之门](https://www.luogu.com.cn/problem/P2284) · 省选/NOI−
- [P2480 [SDOI2010] 古代猪文](https://www.luogu.com.cn/problem/P2480) · 省选/NOI−
- [P3301 [SDOI2013] 方程](https://www.luogu.com.cn/problem/P3301) · 省选/NOI−

**莫比乌斯反演**（10 题）

- [P3172 [CQOI2015] 选数](https://www.luogu.com.cn/problem/P3172) · 省选/NOI−
- [P3307 [SDOI2013] 项链](https://www.luogu.com.cn/problem/P3307) · 省选/NOI−
- [P3312 [SDOI2014] 数表](https://www.luogu.com.cn/problem/P3312) · 省选/NOI−
- [P3790 文艺数学题](https://www.luogu.com.cn/problem/P3790) · 省选/NOI−
- [P4152 [WC2014] 时空穿梭](https://www.luogu.com.cn/problem/P4152) · 省选/NOI−
- [P4318 完全平方数](https://www.luogu.com.cn/problem/P4318) · 省选/NOI−
- [P4449 于神之怒加强版](https://www.luogu.com.cn/problem/P4449) · 省选/NOI−
- [P4844 LJJ爱数数](https://www.luogu.com.cn/problem/P4844) · 省选/NOI−
- [P4917 天守阁的地板](https://www.luogu.com.cn/problem/P4917) · 省选/NOI−
- [P5218 无聊的水题 II](https://www.luogu.com.cn/problem/P5218) · 省选/NOI−

**积性函数**（10 题）

- [P6156 简单题](https://www.luogu.com.cn/problem/P6156) · 省选/NOI−
- [P6222 「P6156 简单题」加强版](https://www.luogu.com.cn/problem/P6222) · 省选/NOI−
- [P6271 [湖北省队互测2014] 一个人的数论](https://www.luogu.com.cn/problem/P6271) · 省选/NOI−
- [P6624 [省选联考 2020 A 卷] 作业题](https://www.luogu.com.cn/problem/P6624) · 省选/NOI−
- [P6825 「EZEC-4」求和](https://www.luogu.com.cn/problem/P6825) · 省选/NOI−
- [P6860 象棋与马](https://www.luogu.com.cn/problem/P6860) · 省选/NOI−
- [P7360 「JZOI-1」红包](https://www.luogu.com.cn/problem/P7360) · 省选/NOI−
- [P7496 干杯！再会！](https://www.luogu.com.cn/problem/P7496) · 省选/NOI−
- [P7504 「HMOI R1」可爱的德丽莎](https://www.luogu.com.cn/problem/P7504) · 省选/NOI−
- [P4213 【模板】杜教筛](https://www.luogu.com.cn/problem/P4213) · 省选/NOI−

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

**高斯消元**（10 题）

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

**矩阵乘法**（10 题）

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

**线性基**（10 题）

- [P3220 [HNOI2012] 与非](https://www.luogu.com.cn/problem/P3220) · 省选/NOI−
- [P3733 [HAOI2017] 八纵八横](https://www.luogu.com.cn/problem/P3733) · 省选/NOI−
- [P4151 [WC2011] 最大 XOR 和路径](https://www.luogu.com.cn/problem/P4151) · 省选/NOI−
- [P4869 albus就是要第一个出场](https://www.luogu.com.cn/problem/P4869) · 省选/NOI−
- [P5169 xtq 的异或和](https://www.luogu.com.cn/problem/P5169) · 省选/NOI−
- [P5556 圣剑护符](https://www.luogu.com.cn/problem/P5556) · 省选/NOI−
- [P7949 [✗✓OI R1] 左方之地](https://www.luogu.com.cn/problem/P7949) · 省选/NOI−
- [P9382 [THUPC 2023 决赛] Freshman Dream](https://www.luogu.com.cn/problem/P9382) · 省选/NOI−
- [P9580 「Cfz Round 1」Wqs Game](https://www.luogu.com.cn/problem/P9580) · 省选/NOI−
- [P10591 BZOJ4671 异或图](https://www.luogu.com.cn/problem/P10591) · 省选/NOI−

#### 组合计数

**组合计数**（10 题）

- [P1066 [NOIP 2006 提高组] 2^k 进制数](https://www.luogu.com.cn/problem/P1066) · 提高
- [P1386 座位安排](https://www.luogu.com.cn/problem/P1386) · 提高
- [P1641 [SCOI2010] 生成字符串](https://www.luogu.com.cn/problem/P1641) · 提高
- [P2182 翻硬币](https://www.luogu.com.cn/problem/P2182) · 提高
- [P2290 [HNOI2004] 树的计数](https://www.luogu.com.cn/problem/P2290) · 提高
- [P2523 [HAOI2011] Problem c](https://www.luogu.com.cn/problem/P2523) · 提高
- [P2606 [ZJOI2010] 排列计数](https://www.luogu.com.cn/problem/P2606) · 提高
- [P2675 《瞿葩的数字游戏》T3-三角圣地](https://www.luogu.com.cn/problem/P2675) · 提高
- [P2768 珍珠项链](https://www.luogu.com.cn/problem/P2768) · 提高
- [P3807 【模板】卢卡斯定理 / Lucas 定理](https://www.luogu.com.cn/problem/P3807) · 提高

**容斥原理**（10 题）

- [P1385 密令](https://www.luogu.com.cn/problem/P1385) · 普及+/提高−
- [P1450 [HAOI2008] 硬币购物](https://www.luogu.com.cn/problem/P1450) · 提高
- [P1715 [USACO16DEC] Lots of Triangles P](https://www.luogu.com.cn/problem/P1715) · 提高
- [P2167 [SDOI2009] Bill的挑战](https://www.luogu.com.cn/problem/P2167) · 提高
- [P2260 [清华集训 2012] 模积和](https://www.luogu.com.cn/problem/P2260) · 提高
- [P2332 [SCOI2006] 数字立方体](https://www.luogu.com.cn/problem/P2332) · 提高
- [P2992 [USACO10OPEN] Triangle Counting G](https://www.luogu.com.cn/problem/P2992) · 提高
- [P3813 [FJOI2017] 矩阵填数](https://www.luogu.com.cn/problem/P3813) · 提高
- [P1316 Mivik 写书](https://www.luogu.com.cn/problem/P1316) · 提高+/省选−
- [P1819 公共子序列](https://www.luogu.com.cn/problem/P1819) · 提高+/省选−

**生成函数**（10 题）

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

- [P2561 [AHOI2002] 黑白瓷砖](https://www.luogu.com.cn/problem/P2561) · 省选/NOI−
- [P4980 【模板】Pólya（Polya）定理](https://www.luogu.com.cn/problem/P4980) · 省选/NOI−
- [P5233 [JSOI2012] 爱之项链](https://www.luogu.com.cn/problem/P5233) · 省选/NOI−
- [P8633 [蓝桥杯 2015 国 B] 模型染色](https://www.luogu.com.cn/problem/P8633) · 省选/NOI−
- [P17096 [ICPC 2017 Qingdao R] Floppy Cube](https://www.luogu.com.cn/problem/P17096) · 省选/NOI−
- [P17206 「DLESS-6」Lost Requiem](https://www.luogu.com.cn/problem/P17206) · 省选/NOI−
- [P17813 [ICPC 2019 Nanchang R] Summon](https://www.luogu.com.cn/problem/P17813) · 省选/NOI−
- [P1446 [HNOI2008] Cards](https://www.luogu.com.cn/problem/P1446) · 省选/NOI−
- [P2565 [SCOI2009] 骰子的学问](https://www.luogu.com.cn/problem/P2565) · 省选/NOI−
- [P10628 [JOI Open 2024] 图书馆 3 / Library 3](https://www.luogu.com.cn/problem/P10628) · 省选/NOI−

**斯特林数**（10 题）

- [P2481 [SDOI2010] 代码拍卖会](https://www.luogu.com.cn/problem/P2481) · 省选/NOI−
- [P2612 [ZJOI2012] 波浪](https://www.luogu.com.cn/problem/P2612) · 省选/NOI−
- [P3214 [HNOI2011] 卡农](https://www.luogu.com.cn/problem/P3214) · 省选/NOI−
- [P3228 [HNOI2013] 数列](https://www.luogu.com.cn/problem/P3228) · 省选/NOI−
- [P3255 [JLOI2013] 地形生成](https://www.luogu.com.cn/problem/P3255) · 省选/NOI−
- [P3266 [JLOI2015] 骗我呢](https://www.luogu.com.cn/problem/P3266) · 省选/NOI−
- [P3330 [ZJOI2011] 看电影](https://www.luogu.com.cn/problem/P3330) · 省选/NOI−
- [P3734 [HAOI2017] 方案数](https://www.luogu.com.cn/problem/P3734) · 省选/NOI−
- [P3757 [CQOI2017] 老C的键盘](https://www.luogu.com.cn/problem/P3757) · 省选/NOI−
- [P4099 [HEOI2013] SAO](https://www.luogu.com.cn/problem/P4099) · 省选/NOI−

#### 概率与博弈

**概率与数学期望**（10 题）

- [P3412 仓鼠找sugar II](https://www.luogu.com.cn/problem/P3412) · 省选/NOI−
- [P4235 Hash?](https://www.luogu.com.cn/problem/P4235) · 省选/NOI−
- [P4517 [JSOI2018] 防御网络](https://www.luogu.com.cn/problem/P4517) · 省选/NOI−
- [P4706 取石子](https://www.luogu.com.cn/problem/P4706) · 省选/NOI−
- [P5298 [PKUWC2018] Minimax](https://www.luogu.com.cn/problem/P5298) · 省选/NOI−
- [P5299 [PKUWC2018] Slay the Spire](https://www.luogu.com.cn/problem/P5299) · 省选/NOI−
- [P5415 [YNOI2019] 游戏](https://www.luogu.com.cn/problem/P5415) · 省选/NOI−
- [P5492 [PKUWC2018] 随机算法](https://www.luogu.com.cn/problem/P5492) · 省选/NOI−
- [P9475 [_-0 A] 考试](https://www.luogu.com.cn/problem/P9475) · 省选/NOI−
- [P10141 [USACO24JAN] Merging Cells P](https://www.luogu.com.cn/problem/P10141) · 省选/NOI−

**简单博弈论**（10 题）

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

#### 快速变换

**FFT**（10 题）

- [P1919 【模板】高精度乘法 / A*B Problem 升级版](https://www.luogu.com.cn/problem/P1919) · 省选/NOI−
- [P3321 [SDOI2015] 序列统计](https://www.luogu.com.cn/problem/P3321) · 省选/NOI−
- [P3338 [ZJOI2014] 力](https://www.luogu.com.cn/problem/P3338) · 省选/NOI−
- [P3723 [AHOI2017/HNOI2017] 礼物](https://www.luogu.com.cn/problem/P3723) · 省选/NOI−
- [P3803 【模板】多项式乘法（FFT）](https://www.luogu.com.cn/problem/P3803) · 省选/NOI−
- [P4091 [HEOI2016/TJOI2016] 求和](https://www.luogu.com.cn/problem/P4091) · 省选/NOI−
- [P4173 残缺的字符串](https://www.luogu.com.cn/problem/P4173) · 省选/NOI−
- [P4199 万径人踪灭](https://www.luogu.com.cn/problem/P4199) · 省选/NOI−
- [P4238 【模板】多项式乘法逆](https://www.luogu.com.cn/problem/P4238) · 省选/NOI−
- [P4239 【模板】任意模数多项式乘法逆](https://www.luogu.com.cn/problem/P4239) · 省选/NOI−

### 5 动态规划（200 题）

#### 核心方法

**状态表示与状态计算**（10 题）

- [P1006 [NOIP 2008 提高组] 传纸条](https://www.luogu.com.cn/problem/P1006) · 普及+/提高−
- [P1021 [NOIP 1999 提高组] 邮票面值设计（疑似错题）](https://www.luogu.com.cn/problem/P1021) · 普及+/提高−
- [P1026 [NOIP 2001 提高组] 统计单词个数](https://www.luogu.com.cn/problem/P1026) · 普及+/提高−
- [P1040 [NOIP 2003 提高组] 加分二叉树](https://www.luogu.com.cn/problem/P1040) · 普及+/提高−
- [P1063 [NOIP 2006 提高组] 能量项链](https://www.luogu.com.cn/problem/P1063) · 普及+/提高−
- [P1064 [NOIP 2006 提高组] 金明的预算方案](https://www.luogu.com.cn/problem/P1064) · 普及+/提高−
- [P1121 环状最大两段子段和](https://www.luogu.com.cn/problem/P1121) · 普及+/提高−
- [P1131 [ZJOI2007] 时态同步](https://www.luogu.com.cn/problem/P1131) · 普及+/提高−
- [P1156 [USACO01OPEN] 垃圾陷阱](https://www.luogu.com.cn/problem/P1156) · 普及+/提高−
- [P1169 [ZJOI2007] 棋盘制作](https://www.luogu.com.cn/problem/P1169) · 普及+/提高−

**边界、初始化与答案表示**（10 题）

- [P1002 [NOIP 2002 普及组] 过河卒](https://www.luogu.com.cn/problem/P1002) · 普及−
- [P1028 [NOIP 2001 普及组] 数的计算](https://www.luogu.com.cn/problem/P1028) · 普及−
- [P1044 [NOIP 2003 普及组] 栈](https://www.luogu.com.cn/problem/P1044) · 普及−
- [P1048 [NOIP 2005 普及组] 采药](https://www.luogu.com.cn/problem/P1048) · 普及−
- [P1060 [NOIP 2006 普及组] 开心的金明](https://www.luogu.com.cn/problem/P1060) · 普及−
- [P1091 [NOIP 2004 提高组] 合唱队形](https://www.luogu.com.cn/problem/P1091) · 普及−
- [P1130 红牌](https://www.luogu.com.cn/problem/P1130) · 普及−
- [P1164 小 A 点菜](https://www.luogu.com.cn/problem/P1164) · 普及−
- [P1203 [IOI 1993 / USACO1.1] 坏掉的项链 Broken Necklace](https://www.luogu.com.cn/problem/P1203) · 普及−
- [P1216 [IOI 1994 / USACO1.5] 数字三角形 Number Triangles](https://www.luogu.com.cn/problem/P1216) · 普及−

**DP 优化：滚动数组**（10 题）

- [P1019 [NOIP 2000 提高组] 单词接龙（疑似错题）](https://www.luogu.com.cn/problem/P1019) · 普及
- [P1025 [NOIP 2001 提高组] 数的划分](https://www.luogu.com.cn/problem/P1025) · 普及
- [P1057 [NOIP 2008 普及组] 传球游戏](https://www.luogu.com.cn/problem/P1057) · 普及
- [P1095 [NOIP 2007 普及组] 守望者的逃离](https://www.luogu.com.cn/problem/P1095) · 普及
- [P1103 书本整理](https://www.luogu.com.cn/problem/P1103) · 普及
- [P1107 [BJWC2008] 雷涛的小猫](https://www.luogu.com.cn/problem/P1107) · 普及
- [P1108 [USACO99FALL] 低价购买](https://www.luogu.com.cn/problem/P1108) · 普及
- [P1171 售货员的难题](https://www.luogu.com.cn/problem/P1171) · 普及+/提高−
- [P1220 关路灯](https://www.luogu.com.cn/problem/P1220) · 普及+/提高−
- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高

**DP 优化：单调队列与斜率优化**（10 题）

- [P2300 合并神犇](https://www.luogu.com.cn/problem/P2300) · 省选/NOI−
- [P3438 [POI 2006] ZAB-Frogs](https://www.luogu.com.cn/problem/P3438) · 省选/NOI−
- [P3023 [USACO11OPEN] Soldering G](https://www.luogu.com.cn/problem/P3023) · 省选/NOI−
- [P3994 高速公路](https://www.luogu.com.cn/problem/P3994) · 省选/NOI−
- [P4056 [JSOI2009] 火星藏宝图](https://www.luogu.com.cn/problem/P4056) · 省选/NOI−
- [P4983 忘情](https://www.luogu.com.cn/problem/P4983) · 省选/NOI−
- [P5308 [COCI 2018/2019 #4] Akvizna](https://www.luogu.com.cn/problem/P5308) · 省选/NOI−
- [P5468 [NOI2019] 回家路线](https://www.luogu.com.cn/problem/P5468) · 省选/NOI−
- [P5504 [JSOI2011] 柠檬](https://www.luogu.com.cn/problem/P5504) · 省选/NOI−
- [P6047 丝之割](https://www.luogu.com.cn/problem/P6047) · 省选/NOI−

#### 基础模型

**数字三角形模型**（10 题）

- [P1113 [USACO02FEB] 杂务](https://www.luogu.com.cn/problem/P1113) · 普及
- [P1122 最大子树和](https://www.luogu.com.cn/problem/P1122) · 普及
- [P1137 旅行计划](https://www.luogu.com.cn/problem/P1137) · 普及
- [P1140 [ICPC 2001 Taejon R] 相似基因](https://www.luogu.com.cn/problem/P1140) · 普及
- [P1209 [USACO1.3] 修理牛棚 Barn Repair](https://www.luogu.com.cn/problem/P1209) · 普及
- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1006 [NOIP 2008 提高组] 传纸条](https://www.luogu.com.cn/problem/P1006) · 普及+/提高−
- [P1136 迎接仪式](https://www.luogu.com.cn/problem/P1136) · 提高
- [P1174 打砖块](https://www.luogu.com.cn/problem/P1174) · 提高

**最长上升子序列模型**（10 题）

- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1006 [NOIP 2008 提高组] 传纸条](https://www.luogu.com.cn/problem/P1006) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1021 [NOIP 1999 提高组] 邮票面值设计（疑似错题）](https://www.luogu.com.cn/problem/P1021) · 普及+/提高−
- [P1026 [NOIP 2001 提高组] 统计单词个数](https://www.luogu.com.cn/problem/P1026) · 普及+/提高−
- [P1040 [NOIP 2003 提高组] 加分二叉树](https://www.luogu.com.cn/problem/P1040) · 普及+/提高−
- [P1043 [NOIP 2003 普及组] 数字游戏](https://www.luogu.com.cn/problem/P1043) · 普及+/提高−
- [P1052 [NOIP 2005 提高组] 过河](https://www.luogu.com.cn/problem/P1052) · 普及+/提高−

**背包问题**（10 题）

- [P1273 [CHCI 2002 Final Exam #2] 有线电视网](https://www.luogu.com.cn/problem/P1273) · 普及+/提高−
- [P1282 [CEOI 1997] 多米诺骨牌](https://www.luogu.com.cn/problem/P1282) · 普及+/提高−
- [P1284 [USACO02FEB] 三角形牧场](https://www.luogu.com.cn/problem/P1284) · 普及+/提高−
- [P1417 烹调方案](https://www.luogu.com.cn/problem/P1417) · 普及+/提高−
- [P1537 [MCERC 1999] 弹珠](https://www.luogu.com.cn/problem/P1537) · 普及+/提高−
- [P1717 钓鱼](https://www.luogu.com.cn/problem/P1717) · 普及+/提高−
- [P1759 通天之潜水](https://www.luogu.com.cn/problem/P1759) · 普及+/提高−
- [P1776 宝物筛选](https://www.luogu.com.cn/problem/P1776) · 普及+/提高−
- [P1941 [NOIP 2014 提高组] 飞扬的小鸟](https://www.luogu.com.cn/problem/P1941) · 普及+/提高−
- [P1272 [USACO02FEB] 重建道路](https://www.luogu.com.cn/problem/P1272) · 提高

**线性 DP**（10 题）

- [P1799 数列](https://www.luogu.com.cn/problem/P1799) · 普及+/提高−
- [P2365 [IOI 2002] 任务安排](https://www.luogu.com.cn/problem/P2365) · 普及+/提高−
- [P5124 [USACO18DEC] Teamwork G](https://www.luogu.com.cn/problem/P5124) · 普及+/提高−
- [P6390 [COCI 2007/2008 #4] POKLON](https://www.luogu.com.cn/problem/P6390) · 普及+/提高−
- [P10957 环路运输](https://www.luogu.com.cn/problem/P10957) · 普及+/提高−
- [P10964 Fence Obstacle Course](https://www.luogu.com.cn/problem/P10964) · 普及+/提高−
- [P12302 [ICPC 2023 WF] 时差](https://www.luogu.com.cn/problem/P12302) · 普及+/提高−
- [P12728 [KOI 2021 Round 2] 直升机着陆场](https://www.luogu.com.cn/problem/P12728) · 普及+/提高−
- [P13871 [蓝桥杯 2024 省 Java/Python A] 吊坠](https://www.luogu.com.cn/problem/P13871) · 普及+/提高−
- [P14078 [GESP202509 七级] 金币收集](https://www.luogu.com.cn/problem/P14078) · 普及+/提高−

**区间 DP**（10 题）

- [P1388 算式](https://www.luogu.com.cn/problem/P1388) · 普及+/提高−
- [P1430 序列取数](https://www.luogu.com.cn/problem/P1430) · 普及+/提高−
- [P1622 释放囚犯](https://www.luogu.com.cn/problem/P1622) · 普及+/提高−
- [P1389 一个关于序列的游戏](https://www.luogu.com.cn/problem/P1389) · 提高
- [P2217 [HAOI2007] 分割矩阵](https://www.luogu.com.cn/problem/P2217) · 提高
- [P2581 [ZJOI2005] Genotype](https://www.luogu.com.cn/problem/P2581) · 提高
- [P3102 [USACO14FEB] Secret Code S](https://www.luogu.com.cn/problem/P3102) · 提高
- [P4481 [BJWC2018] 序列合并](https://www.luogu.com.cn/problem/P4481) · 提高
- [P4539 [SCOI2006] zh_tree](https://www.luogu.com.cn/problem/P4539) · 提高
- [P4870 [BalticOI 2009] 甲虫 (Day1)](https://www.luogu.com.cn/problem/P4870) · 提高

**计数类 DP**（10 题）

- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1006 [NOIP 2008 提高组] 传纸条](https://www.luogu.com.cn/problem/P1006) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1136 迎接仪式](https://www.luogu.com.cn/problem/P1136) · 提高
- [P1174 打砖块](https://www.luogu.com.cn/problem/P1174) · 提高

**数位统计 DP**（10 题）

- [P1633 二进制](https://www.luogu.com.cn/problem/P1633) · 提高
- [P1662 数7](https://www.luogu.com.cn/problem/P1662) · 提高
- [P2106 Sam 数](https://www.luogu.com.cn/problem/P2106) · 提高
- [P2188 小Z的 k 紧凑数](https://www.luogu.com.cn/problem/P2188) · 提高
- [P2518 [HAOI2010] 计数](https://www.luogu.com.cn/problem/P2518) · 提高
- [P2727 [USACO3.2] 01串 Stringsobits](https://www.luogu.com.cn/problem/P2727) · 提高
- [P4124 [CQOI2016] 手机号码](https://www.luogu.com.cn/problem/P4124) · 提高
- [P4127 [AHOI2009] 同类分布](https://www.luogu.com.cn/problem/P4127) · 提高
- [P4317 花神的数论题](https://www.luogu.com.cn/problem/P4317) · 提高
- [P5128 好时光](https://www.luogu.com.cn/problem/P5128) · 提高

**状态压缩 DP**（10 题）

- [P1539 [TJOI2011] 01矩阵](https://www.luogu.com.cn/problem/P1539) · 提高
- [P1648 看守](https://www.luogu.com.cn/problem/P1648) · 提高
- [P1837 [NEERC 2005] 单人纸牌](https://www.luogu.com.cn/problem/P1837) · 提高
- [P1896 [SCOI2005] 互不侵犯](https://www.luogu.com.cn/problem/P1896) · 提高
- [P2228 [HNOI2001] 洋洋吃蛋糕](https://www.luogu.com.cn/problem/P2228) · 提高
- [P2473 [SCOI2008] 奖励关](https://www.luogu.com.cn/problem/P2473) · 提高
- [P2704 [NOI2001] 炮兵阵地](https://www.luogu.com.cn/problem/P2704) · 提高
- [P2831 [NOIP 2016 提高组] 愤怒的小鸟](https://www.luogu.com.cn/problem/P2831) · 提高
- [P2915 [USACO08NOV] Mixed Up Cows G](https://www.luogu.com.cn/problem/P2915) · 提高
- [P3044 [USACO12FEB] Relocation S](https://www.luogu.com.cn/problem/P3044) · 提高

**树形 DP**（10 题）

- [P1269 信号放大器](https://www.luogu.com.cn/problem/P1269) · 提高
- [P1270 “访问”美术馆](https://www.luogu.com.cn/problem/P1270) · 提高
- [P1453 城市环路](https://www.luogu.com.cn/problem/P1453) · 提高
- [P1543 [POI 2004] SZP](https://www.luogu.com.cn/problem/P1543) · 提高
- [P2279 [HNOI2003] 消防局的设立](https://www.luogu.com.cn/problem/P2279) · 提高
- [P2515 [HAOI2010] 软件安装](https://www.luogu.com.cn/problem/P2515) · 提高
- [P2607 [ZJOI2008] 骑士](https://www.luogu.com.cn/problem/P2607) · 提高
- [P2977 [USACO10JAN] Cow Telephones G](https://www.luogu.com.cn/problem/P2977) · 提高
- [P3022 [USACO11OPEN] Odd degrees G](https://www.luogu.com.cn/problem/P3022) · 提高
- [P3177 [HAOI2015] 树上染色](https://www.luogu.com.cn/problem/P3177) · 提高

**记忆化搜索**（10 题）

- [P1278 [COI 2001] 单词游戏](https://www.luogu.com.cn/problem/P1278) · 普及+/提高−
- [P1512 [ICPC 2001 Taejon R] 伊甸园日历游戏](https://www.luogu.com.cn/problem/P1512) · 普及+/提高−
- [P1880 [NOI1995] 石子合并](https://www.luogu.com.cn/problem/P1880) · 普及+/提高−
- [P2226 [HNOI2001] 遥控赛车比赛](https://www.luogu.com.cn/problem/P2226) · 普及+/提高−
- [P2536 [AHOI2005] 病毒检测](https://www.luogu.com.cn/problem/P2536) · 普及+/提高−
- [P2890 [USACO07OPEN] Cheapest Palindrome G](https://www.luogu.com.cn/problem/P2890) · 普及+/提高−
- [P2921 [USACO08DEC] Trick or Treat on the Farm G](https://www.luogu.com.cn/problem/P2921) · 普及+/提高−
- [P3609 [USACO17JAN] Hoof, Paper, Scissor G](https://www.luogu.com.cn/problem/P3609) · 普及+/提高−
- [P3627 [APIO2009] 抢掠计划](https://www.luogu.com.cn/problem/P3627) · 普及+/提高−
- [P3956 [NOIP 2017 普及组] 棋盘](https://www.luogu.com.cn/problem/P3956) · 普及+/提高−

#### 状态与优化专题

**状态机模型**（10 题）

- [P1004 [NOIP 2000 提高组] 方格取数](https://www.luogu.com.cn/problem/P1004) · 普及+/提高−
- [P1005 [NOIP 2007 提高组] 矩阵取数游戏](https://www.luogu.com.cn/problem/P1005) · 普及+/提高−
- [P1006 [NOIP 2008 提高组] 传纸条](https://www.luogu.com.cn/problem/P1006) · 普及+/提高−
- [P1018 [NOIP 2000 提高组] 乘积最大](https://www.luogu.com.cn/problem/P1018) · 普及+/提高−
- [P1020 [NOIP 1999 提高组] 导弹拦截](https://www.luogu.com.cn/problem/P1020) · 普及+/提高−
- [P1070 [NOIP 2009 普及组] 道路游戏](https://www.luogu.com.cn/problem/P1070) · 提高
- [P1099 [NOIP 2007 提高组] 树网的核](https://www.luogu.com.cn/problem/P1099) · 提高
- [P1128 [HNOI2001] 求正整数](https://www.luogu.com.cn/problem/P1128) · 提高
- [P1136 迎接仪式](https://www.luogu.com.cn/problem/P1136) · 提高
- [P1174 打砖块](https://www.luogu.com.cn/problem/P1174) · 提高

**单调队列优化 DP**（10 题）

- [P1973 [NOI2011] NOI 嘉年华](https://www.luogu.com.cn/problem/P1973) · 省选/NOI−
- [P3267 [JLOI2016/SHOI2016] 侦察守卫](https://www.luogu.com.cn/problem/P3267) · 省选/NOI−
- [P3643 [APIO2016] 划艇](https://www.luogu.com.cn/problem/P3643) · 省选/NOI−
- [P4699 [CEOI 2011] Teams](https://www.luogu.com.cn/problem/P4699) · 省选/NOI−
- [P4765 [CERC2014] The Imp](https://www.luogu.com.cn/problem/P4765) · 省选/NOI−
- [P5979 [PA 2014] Druzyny](https://www.luogu.com.cn/problem/P5979) · 省选/NOI−
- [P6001 [CEOI 2016] popeala](https://www.luogu.com.cn/problem/P6001) · 省选/NOI−
- [P6173 [USACO16FEB] Circular Barn P](https://www.luogu.com.cn/problem/P6173) · 省选/NOI−
- [P6689 序列](https://www.luogu.com.cn/problem/P6689) · 省选/NOI−
- [P6734 「Wdsr-2」阴阳玉](https://www.luogu.com.cn/problem/P6734) · 省选/NOI−

**斜率优化 DP**（10 题）

- [P6302 [NOI2019] 回家路线 加强版](https://www.luogu.com.cn/problem/P6302) · 省选/NOI−
- [P7747 [COCI 2011/2012 #3] TRAKA](https://www.luogu.com.cn/problem/P7747) · 省选/NOI−
- [P7926 「EVOI-RD2」大胃王](https://www.luogu.com.cn/problem/P7926) · 省选/NOI−
- [P8632 [蓝桥杯 2015 国 B] 居民集会](https://www.luogu.com.cn/problem/P8632) · 省选/NOI−
- [P8726 [蓝桥杯 2020 省 AB3] 旅行家](https://www.luogu.com.cn/problem/P8726) · 省选/NOI−
- [P9225 「PEOI Rd1」寻宝（treasure）](https://www.luogu.com.cn/problem/P9225) · 省选/NOI−
- [P9476 [_-0 B] 地铁](https://www.luogu.com.cn/problem/P9476) · 省选/NOI−
- [P10074 [GDKOI2024 普及组] 刷野 III](https://www.luogu.com.cn/problem/P10074) · 省选/NOI−
- [P10333 [UESTCPC 2024] 打字](https://www.luogu.com.cn/problem/P10333) · 省选/NOI−
- [P10602 [CEOI 2009] Harbingers](https://www.luogu.com.cn/problem/P10602) · 省选/NOI−

#### 进阶模型

**基环树 DP**（10 题）

- [P2081 [NOI2012] 迷失游乐园](https://www.luogu.com.cn/problem/P2081) · 省选/NOI−
- [P2454 [SCOI2008] 城堡 - 数据加强版](https://www.luogu.com.cn/problem/P2454) · 省选/NOI−
- [P3472 [POI 2008] MAF-Mafia](https://www.luogu.com.cn/problem/P3472) · 省选/NOI−
- [P3673 小清新计数题](https://www.luogu.com.cn/problem/P3673) · 省选/NOI−
- [P5049 [NOIP 2018 提高组] 旅行 加强版](https://www.luogu.com.cn/problem/P5049) · 省选/NOI−
- [P7563 [JOISC 2021] 最悪の記者 4 (Worst Reporter 4) (Day4)](https://www.luogu.com.cn/problem/P7563) · 省选/NOI−
- [P7929 [COCI 2021/2022 #1] Logičari](https://www.luogu.com.cn/problem/P7929) · 省选/NOI−
- [P8288 「DAOI R1」Fireworks](https://www.luogu.com.cn/problem/P8288) · 省选/NOI−
- [P8439 Altale (Fan-made FTR 7)](https://www.luogu.com.cn/problem/P8439) · 省选/NOI−
- [P8503 「CGOI-2」No mind to think](https://www.luogu.com.cn/problem/P8503) · 省选/NOI−

**四边形不等式优化**（10 题）

- [P1912 [NOI2009] 诗人小G](https://www.luogu.com.cn/problem/P1912) · 省选/NOI−
- [P3515 [POI 2011] Lightning Conductor](https://www.luogu.com.cn/problem/P3515) · 省选/NOI−
- [P4767 [IOI 2000] 邮局 加强版](https://www.luogu.com.cn/problem/P4767) · 省选/NOI−
- [P5503 [JSOI2016] 灯塔](https://www.luogu.com.cn/problem/P5503) · 省选/NOI−
- [P6918 [ICPC 2016 WF] Branch Assignment](https://www.luogu.com.cn/problem/P6918) · 省选/NOI−
- [P7998 [WFOI - 01] 猜数（guess）](https://www.luogu.com.cn/problem/P7998) · 省选/NOI−
- [P10538 [APIO2024] 星际列车](https://www.luogu.com.cn/problem/P10538) · 省选/NOI−
- [P10769 「CROI · R2」公交接驳](https://www.luogu.com.cn/problem/P10769) · 省选/NOI−
- [P10861 [HBCPC2024] MACARON Likes Happy Endings](https://www.luogu.com.cn/problem/P10861) · 省选/NOI−
- [P10966 K-Anonymous Sequence](https://www.luogu.com.cn/problem/P10966) · 省选/NOI−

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

### 6 贪心（40 题）

**贪心策略与正确性证明**（10 题）

- [P1012 [NOIP 1998 提高组] 拼数](https://www.luogu.com.cn/problem/P1012) · 普及+/提高−
- [P1053 [NOIP 2005 提高组] 篝火晚会](https://www.luogu.com.cn/problem/P1053) · 提高
- [P1080 [NOIP 2012 提高组] 国王游戏](https://www.luogu.com.cn/problem/P1080) · 提高
- [P1248 加工生产调度](https://www.luogu.com.cn/problem/P1248) · 提高
- [P1254 扇区填数](https://www.luogu.com.cn/problem/P1254) · 提高
- [P1315 [NOIP 2011 提高组] 观光公交](https://www.luogu.com.cn/problem/P1315) · 提高
- [P1561 [USACO12JAN] Mountain Climbing S](https://www.luogu.com.cn/problem/P1561) · 提高
- [P1709 [SEERC 2003 / USACO5.5] 隐藏口令 Hidden Password](https://www.luogu.com.cn/problem/P1709) · 提高
- [P1846 [BalkanOI 2004] 游戏](https://www.luogu.com.cn/problem/P1846) · 提高
- [P1899 魔法物品](https://www.luogu.com.cn/problem/P1899) · 提高

**排序贪心、区间贪心**（10 题）

- [P1007 独木桥](https://www.luogu.com.cn/problem/P1007) · 普及
- [P1016 [NOIP 1999 普及组/提高组] 旅行家的预算](https://www.luogu.com.cn/problem/P1016) · 普及
- [P1056 [NOIP 2008 普及组] 排座椅](https://www.luogu.com.cn/problem/P1056) · 普及
- [P1167 刷题](https://www.luogu.com.cn/problem/P1167) · 普及
- [P1182 数列分段 Section II](https://www.luogu.com.cn/problem/P1182) · 普及
- [P1199 [NOIP 2010 普及组] 三国游戏](https://www.luogu.com.cn/problem/P1199) · 普及
- [P1233 [ICPC 2001 Taejon R] 木棍加工](https://www.luogu.com.cn/problem/P1233) · 普及
- [P1686 挑战](https://www.luogu.com.cn/problem/P1686) · 普及+/提高−
- [P1766 液体滴落](https://www.luogu.com.cn/problem/P1766) · 普及+/提高−
- [P1809 过河问题](https://www.luogu.com.cn/problem/P1809) · 普及+/提高−

**哈夫曼类问题**（10 题）

- [B2168 【模板】哈夫曼编码](https://www.luogu.com.cn/problem/B2168) · 普及
- [P1249 最大乘积](https://www.luogu.com.cn/problem/P1249) · 普及
- [P1250 种树](https://www.luogu.com.cn/problem/P1250) · 普及
- [P1281 [CERC1998] 书的复制](https://www.luogu.com.cn/problem/P1281) · 普及
- [P1323 删数问题](https://www.luogu.com.cn/problem/P1323) · 普及
- [P1792 [国家集训队] 种树](https://www.luogu.com.cn/problem/P1792) · 提高
- [P1552 [APIO2012] 派遣](https://www.luogu.com.cn/problem/P1552) · 提高+/省选−
- [P6915 [ICPC 2015 WF] Weather Report](https://www.luogu.com.cn/problem/P6915) · 省选/NOI−
- [P7124 [Ynoi2008] stcm](https://www.luogu.com.cn/problem/P7124) · 省选/NOI−
- [P9969 [THUPC 2024 初赛] 分治乘法](https://www.luogu.com.cn/problem/P9969) · 省选/NOI−

**反悔贪心等扩展模型**（10 题）

- [P4511 [CTSC2015] 日程管理](https://www.luogu.com.cn/problem/P4511) · 省选/NOI−
- [P4577 [FJOI2018] 领导集团问题](https://www.luogu.com.cn/problem/P4577) · 省选/NOI−
- [P4597 序列 sequence](https://www.luogu.com.cn/problem/P4597) · 省选/NOI−
- [P4694 [PA 2013] Raper](https://www.luogu.com.cn/problem/P4694) · 省选/NOI−
- [P5633 最小度限制生成树](https://www.luogu.com.cn/problem/P5633) · 省选/NOI−
- [P6847 [CEOI 2019] Magic Tree](https://www.luogu.com.cn/problem/P6847) · 省选/NOI−
- [P7219 [JOISC 2020] 星座 3](https://www.luogu.com.cn/problem/P7219) · 省选/NOI−
- [P10046 [CCPC 2023 北京市赛] 哈密顿](https://www.luogu.com.cn/problem/P10046) · 省选/NOI−
- [P10736 [SEERC 2020] Archeologists](https://www.luogu.com.cn/problem/P10736) · 省选/NOI−
- [P11710 「KTSC 2020 R2」一二三](https://www.luogu.com.cn/problem/P11710) · 省选/NOI−

### 7 计算几何（98 题）

**二维计算几何基础**（10 题）

- [P1429 平面最近点对（加强版）](https://www.luogu.com.cn/problem/P1429) · 提高
- [P1863 独眼兔](https://www.luogu.com.cn/problem/P1863) · 提高
- [P2116 [NEERC 2001] 城墙](https://www.luogu.com.cn/problem/P2116) · 提高
- [P2589 [ZJOI2006] 碗的叠放](https://www.luogu.com.cn/problem/P2589) · 提高
- [P2742 【模板】二维凸包 / [USACO5.1] 圈奶牛Fencing the Cows](https://www.luogu.com.cn/problem/P2742) · 提高
- [P2924 [USACO08DEC] Largest Fence G](https://www.luogu.com.cn/problem/P2924) · 提高
- [P3194 [HNOI2008] 水平可见直线](https://www.luogu.com.cn/problem/P3194) · 提高
- [P4675 [BalticOI 2016] Park (day1)](https://www.luogu.com.cn/problem/P4675) · 提高
- [P6143 [USACO20FEB] Equilateral Triangles P](https://www.luogu.com.cn/problem/P6143) · 提高
- [P6679 [COCI 2019/2020 #2] Zvijezda](https://www.luogu.com.cn/problem/P6679) · 提高

**二维凸包**（10 题）

- [P1452 [USACO03FALL] Beauty Contest G](https://www.luogu.com.cn/problem/P1452) · 省选/NOI−
- [P2287 [HNOI2004] 最佳包裹](https://www.luogu.com.cn/problem/P2287) · 省选/NOI−
- [P3187 [HNOI2007] 最小矩形覆盖](https://www.luogu.com.cn/problem/P3187) · 省选/NOI−
- [P3222 [HNOI2012] 射箭](https://www.luogu.com.cn/problem/P3222) · 省选/NOI−
- [P3291 [SCOI2016] 妖怪](https://www.luogu.com.cn/problem/P3291) · 省选/NOI−
- [P3299 [SDOI2013] 保护出题人](https://www.luogu.com.cn/problem/P3299) · 省选/NOI−
- [P3309 [SDOI2014] 向量集](https://www.luogu.com.cn/problem/P3309) · 省选/NOI−
- [P3442 [POI 2006] NAJ-The Invasion](https://www.luogu.com.cn/problem/P3442) · 省选/NOI−
- [P3680 [CERC2016] 凸轮廓线 Convex Contour](https://www.luogu.com.cn/problem/P3680) · 省选/NOI−
- [P4049 [JSOI2007] 合金](https://www.luogu.com.cn/problem/P4049) · 省选/NOI−

**半平面交**（10 题）

- [P2600 [ZJOI2008] 瞭望塔](https://www.luogu.com.cn/problem/P2600) · 省选/NOI−
- [P3256 [JLOI2013] 赛车](https://www.luogu.com.cn/problem/P3256) · 省选/NOI−
- [P3493 [POI 2009] WSP-Island](https://www.luogu.com.cn/problem/P3493) · 省选/NOI−
- [P4196 【模板】半平面交 / [CQOI2006] 凸多边形](https://www.luogu.com.cn/problem/P4196) · 省选/NOI−
- [P5928 [清华集训 2014] 文学](https://www.luogu.com.cn/problem/P5928) · 省选/NOI−
- [P7397 雨水收集系统（2021 CoE-I E）](https://www.luogu.com.cn/problem/P7397) · 省选/NOI−
- [P11264 [COTS 2018] 逃遁 Bijeg](https://www.luogu.com.cn/problem/P11264) · 省选/NOI−
- [P3297 [SDOI2013] 逃考](https://www.luogu.com.cn/problem/P3297) · NOI/NOI+/CTSC
- [P4250 [SCOI2015] 小凸想跑步](https://www.luogu.com.cn/problem/P4250) · NOI/NOI+/CTSC
- [P4642 [BJWC2008] 方程](https://www.luogu.com.cn/problem/P4642) · NOI/NOI+/CTSC

**最小圆覆盖**（10 题）

- [P1222 三角形](https://www.luogu.com.cn/problem/P1222) · 省选/NOI−
- [P1691 [ICPC 2016 WF] Oil](https://www.luogu.com.cn/problem/P1691) · 省选/NOI−
- [P1742 最小圆覆盖](https://www.luogu.com.cn/problem/P1742) · 省选/NOI−
- [P1995 [NOI2011] 智能车比赛](https://www.luogu.com.cn/problem/P1995) · 省选/NOI−
- [P2333 [SCOI2006] 一孔之见](https://www.luogu.com.cn/problem/P2333) · 省选/NOI−
- [P2510 [HAOI2008] 下落的圆盘](https://www.luogu.com.cn/problem/P2510) · 省选/NOI−
- [P2533 [AHOI2012] 信号塔](https://www.luogu.com.cn/problem/P2533) · 省选/NOI−
- [P2588 [ZJOI2008] Risk](https://www.luogu.com.cn/problem/P2588) · 省选/NOI−
- [P3061 [USACO12DEC] Crazy Fences S](https://www.luogu.com.cn/problem/P3061) · 省选/NOI−
- [P3217 [HNOI2011] 数矩形](https://www.luogu.com.cn/problem/P3217) · 省选/NOI−

**三维计算几何基础**（9 题）

- [P15104 [ICPC 2025 LAC] Just Look Up](https://www.luogu.com.cn/problem/P15104) · 省选/NOI−
- [P2287 [HNOI2004] 最佳包裹](https://www.luogu.com.cn/problem/P2287) · 省选/NOI−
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

**旋转卡壳**（10 题）

- [P6247 [SDOI2012] 最近最远点对](https://www.luogu.com.cn/problem/P6247) · 提高+/省选−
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

- [P1034 [NOIP 2002 提高组] 矩形覆盖](https://www.luogu.com.cn/problem/P1034) · 普及+/提高−
- [P1153 点和线](https://www.luogu.com.cn/problem/P1153) · 普及+/提高−
- [P1302 [CEOI 1998] 可见矩形](https://www.luogu.com.cn/problem/P1302) · 普及+/提高−
- [P3219 [HNOI2012] 三角形覆盖问题](https://www.luogu.com.cn/problem/P3219) · 省选/NOI−
- [P3268 [JLOI2016] 圆的异或并](https://www.luogu.com.cn/problem/P3268) · 省选/NOI−
- [P3428 [POI 2005] AKC-Special Forces Manoeuvres](https://www.luogu.com.cn/problem/P3428) · 省选/NOI−
- [P3454 [POI 2007] OSI-Axes of Symmetry](https://www.luogu.com.cn/problem/P3454) · 省选/NOI−
- [P3476 [POI 2008] TRO-Triangles](https://www.luogu.com.cn/problem/P3476) · 省选/NOI−
- [P1756 [NOI2009] 描边](https://www.luogu.com.cn/problem/P1756) · NOI/NOI+/CTSC
- [P3316 [SDOI2014] 里面还是外面](https://www.luogu.com.cn/problem/P3316) · NOI/NOI+/CTSC

**扫描线**（10 题）

- [P3081 [USACO13MAR] Hill Walk G](https://www.luogu.com.cn/problem/P3081) · 省选/NOI−
- [P3108 [USACO14OPEN] Cow Optics G](https://www.luogu.com.cn/problem/P3108) · 省选/NOI−
- [P3576 [POI 2014] MRO-Ant colony](https://www.luogu.com.cn/problem/P3576) · 省选/NOI−
- [P3997 [SHOI2013] 扇形面积并](https://www.luogu.com.cn/problem/P3997) · 省选/NOI−
- [P4406 [CQOI2005] 三角形面积并](https://www.luogu.com.cn/problem/P4406) · 省选/NOI−
- [P4633 [POI 2004] WYS](https://www.luogu.com.cn/problem/P4633) · 省选/NOI−
- [P4876 [USACO14MAR] The Lazy Cow G](https://www.luogu.com.cn/problem/P4876) · 省选/NOI−
- [P4985 反射](https://www.luogu.com.cn/problem/P4985) · 省选/NOI−
- [P5070 [Ynoi Easy Round 2015] 即便看不到未来](https://www.luogu.com.cn/problem/P5070) · 省选/NOI−
- [P5302 [GXOI/GZOI2019] 特技飞行](https://www.luogu.com.cn/problem/P5302) · 省选/NOI−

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

### 8 高级搜索与基础专题（65 题）

#### 专题

**模拟退火**（10 题）

- [P3162 [CQOI2012] 组装](https://www.luogu.com.cn/problem/P3162) · 省选/NOI−
- [P3959 [NOIP 2017 提高组] 宝藏](https://www.luogu.com.cn/problem/P3959) · 省选/NOI−
- [P4005 [清华集训 2017] 小 Y 和地铁](https://www.luogu.com.cn/problem/P4005) · 省选/NOI−
- [P4044 [AHOI2014/JSOI2014] 保龄球](https://www.luogu.com.cn/problem/P4044) · 省选/NOI−
- [P4274 [NOI2004] 小H的小屋](https://www.luogu.com.cn/problem/P4274) · 省选/NOI−
- [P4966 基地建设](https://www.luogu.com.cn/problem/P4966) · 省选/NOI−
- [P5544 [JSOI2016] 炸弹攻击1](https://www.luogu.com.cn/problem/P5544) · 省选/NOI−
- [P5974 [CEOI 2006] ANTENNA](https://www.luogu.com.cn/problem/P5974) · 省选/NOI−
- [P6989 [NEERC 2014] Epic Win!](https://www.luogu.com.cn/problem/P6989) · 省选/NOI−
- [P7218 [JOISC 2020] 伝説の団子職人](https://www.luogu.com.cn/problem/P7218) · 省选/NOI−

**爬山法**（5 题）

- [P14369 [JOISC 2018] 路网服务 / Road Service](https://www.luogu.com.cn/problem/P14369) · 省选/NOI−
- [P2099 [NOI2007] 调兵遣将](https://www.luogu.com.cn/problem/P2099) · NOI/NOI+/CTSC
- [P10010 [集训队互测 2023] Grievous Lady](https://www.luogu.com.cn/problem/P10010) · NOI/NOI+/CTSC
- [P13210 [GCJ 2016 Finals] Radioactive Islands](https://www.luogu.com.cn/problem/P13210) · NOI/NOI+/CTSC
- [P7558 [JOISC 2021] 曲芸飛行 (Day1)](https://www.luogu.com.cn/problem/P7558) · NOI/NOI+/CTSC

**启发式合并**（10 题）

- [P3521 [POI 2011] ROT-Tree Rotations](https://www.luogu.com.cn/problem/P3521) · 提高+/省选−
- [P4103 [HEOI2014] 大工程](https://www.luogu.com.cn/problem/P4103) · 省选/NOI−
- [P4219 [BJOI2014] 大融合](https://www.luogu.com.cn/problem/P4219) · 省选/NOI−
- [P5666 [CSP-S 2019] 树的重心](https://www.luogu.com.cn/problem/P5666) · 省选/NOI−
- [P6326 Shopping](https://www.luogu.com.cn/problem/P6326) · 省选/NOI−
- [P6623 [省选联考 2020 A 卷] 树](https://www.luogu.com.cn/problem/P6623) · 省选/NOI−
- [P7597 「EZEC-8」猜树 加强版](https://www.luogu.com.cn/problem/P7597) · 省选/NOI−
- [P7880 [Ynoi2006] rldcot](https://www.luogu.com.cn/problem/P7880) · 省选/NOI−
- [P8026 [ONTAK2015] Bajtocja](https://www.luogu.com.cn/problem/P8026) · 省选/NOI−
- [P9655 『GROI-R2』 Beside You](https://www.luogu.com.cn/problem/P9655) · 省选/NOI−

**Manacher 算法**（10 题）

- [P3279 [SCOI2013] 密码](https://www.luogu.com.cn/problem/P3279) · 省选/NOI−
- [P3546 [POI 2012] PRE-Prefixuffix](https://www.luogu.com.cn/problem/P3546) · 省选/NOI−
- [P4287 [SHOI2011] 双倍回文](https://www.luogu.com.cn/problem/P4287) · 省选/NOI−
- [P8631 [蓝桥杯 2015 国 AC] 切开字符串](https://www.luogu.com.cn/problem/P8631) · 省选/NOI−
- [P9482 [NOI2023] 字符串](https://www.luogu.com.cn/problem/P9482) · 省选/NOI−
- [P9646 [SNCPC2019] Paper-cutting](https://www.luogu.com.cn/problem/P9646) · 省选/NOI−
- [P12977 泪雨 Namid[A]me](https://www.luogu.com.cn/problem/P12977) · 省选/NOI−
- [P14061 【MX-X21-T6】[IAMOI R5] 希望有羽毛和翅膀](https://www.luogu.com.cn/problem/P14061) · 省选/NOI−
- [P14830 [THUPC 2026 初赛] 回响形态](https://www.luogu.com.cn/problem/P14830) · 省选/NOI−
- [P16693 Tokitsukaze and Palindrome Border](https://www.luogu.com.cn/problem/P16693) · 省选/NOI−

**最小表示法**（10 题）

- [P3375 【模板】KMP](https://www.luogu.com.cn/problem/P3375) · 普及+/提高−
- [P3449 [POI 2006] PAL-Palindromes](https://www.luogu.com.cn/problem/P3449) · 普及+/提高−
- [P3618 误会](https://www.luogu.com.cn/problem/P3618) · 普及+/提高−
- [P4391 [BalticOI 2009] Radio Transmission 无线传输](https://www.luogu.com.cn/problem/P4391) · 普及+/提高−
- [P5546 [POI 2000 R3] 公共串](https://www.luogu.com.cn/problem/P5546) · 普及+/提高−
- [P9149 串串题](https://www.luogu.com.cn/problem/P9149) · 提高
- [P11435 [Code+#8 决赛] 报数Ⅱ](https://www.luogu.com.cn/problem/P11435) · 提高
- [P3193 [HNOI2008] GT考试](https://www.luogu.com.cn/problem/P3193) · 提高+/省选−
- [P3426 [POI 2005] SZA-Template](https://www.luogu.com.cn/problem/P3426) · 提高+/省选−
- [P5770 [JSOI2016] 无界单词](https://www.luogu.com.cn/problem/P5770) · 提高+/省选−

**构造**（10 题）

- [P3226 [HNOI2012] 集合选数](https://www.luogu.com.cn/problem/P3226) · 省选/NOI−
- [P3553 [POI 2013] INS-Inspector](https://www.luogu.com.cn/problem/P3553) · 省选/NOI−
- [P3566 [POI 2014] KLO-Bricks](https://www.luogu.com.cn/problem/P3566) · 省选/NOI−
- [P3599 Koishi Loves Construction](https://www.luogu.com.cn/problem/P3599) · 省选/NOI−
- [P3640 [APIO2013] 出题人](https://www.luogu.com.cn/problem/P3640) · 省选/NOI−
- [P3666 [USACO17OPEN] COWBASIC P](https://www.luogu.com.cn/problem/P3666) · 省选/NOI−
- [P3765 总统选举](https://www.luogu.com.cn/problem/P3765) · 省选/NOI−
- [P3830 [SHOI2012] 随机树](https://www.luogu.com.cn/problem/P3830) · 省选/NOI−
- [P3981 琅泽难题](https://www.luogu.com.cn/problem/P3981) · 省选/NOI−
- [P4226 [清华集训 2017] 避难所](https://www.luogu.com.cn/problem/P4226) · 省选/NOI−

**打表**（10 题）

- [P1022 [NOIP 2000 普及组] 计算器的改良](https://www.luogu.com.cn/problem/P1022) · 普及
- [P1058 [NOIP 2008 普及组] 立体图](https://www.luogu.com.cn/problem/P1058) · 普及
- [P1061 [NOIP 2006 普及组] Jam 的计数法](https://www.luogu.com.cn/problem/P1061) · 普及
- [P1065 [NOIP 2006 提高组] 作业调度方案](https://www.luogu.com.cn/problem/P1065) · 普及
- [P1124 [ZJOI2001] 文件压缩](https://www.luogu.com.cn/problem/P1124) · 普及+/提高−
- [P1175 表达式的转换](https://www.luogu.com.cn/problem/P1175) · 普及+/提高−
- [P1185 绘制二叉树](https://www.luogu.com.cn/problem/P1185) · 普及+/提高−
- [P1039 [NOIP 2003 提高组] 侦探推理](https://www.luogu.com.cn/problem/P1039) · 提高
- [P1050 [NOIP 2005 普及组] 循环](https://www.luogu.com.cn/problem/P1050) · 提高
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
