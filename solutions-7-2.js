(() => {
  const m = String.raw;
  const P='proof', C='calculation';
  const references = [
    '同 §7.2 第 1 题，印刷 234–235 页。',
    '本小问组在所核对的旧资料 §7.2 中没有独立对应题，按第六版题面作答。',
    '对应旧资料 §7.2 第 2 题，印刷 235–236 页。第（3）问的下界因子需保证非负。',
    '对应旧资料 §7.2 第 3 题，印刷 236 页。',
    m`对应旧资料 §7.2 第 4 题，印刷 236 页。通常的扩充实数运算中 \(0\cdot(+\infty)\) 无定义。`,
    '对应旧资料 §7.2 第 5 题，印刷 236–237 页。',
    '对应旧资料 §7.2 第 6 题，印刷 237 页。',
  ];
  const source = number => ({description:references[number-1]+' 对照资料文件名标注第五版。'});

  window.addTextbookQuestions('7.2','example',[
    [163,C,'从子列找上、下极限',
      m`求下列三列的上、下极限：\((-1)^n\frac{n}{n+1}\)、\(\sin\frac{n\pi}{4}\)、\(\frac1n\)。`,
      '有界数列的上、下极限是最大、最小聚点。找达到边界的子列，再排除边界之外的聚点。',
      m`（一）令 \(a_n=(-1)^n\frac n{n+1}\)。因为 \(-1<a_n<1\)，聚点只能落在 \([-1,1]\)。且
\[\begin{aligned}
a_{2k} &= \tfrac{2k}{2k+1}\to 1,\\
a_{2k-1} &= -\tfrac{2k-1}{2k}\to -1.
\end{aligned}\]
故 \(\limsup a_n=1,\ \liminf a_n=-1\)。

（二）令 \(b_n=\sin\frac{n\pi}{4}\)。它满足 \(-1\le b_n\le1\)，而 \(b_{8k+2}=1,\ b_{8k+6}=-1\)，每一个值都重复无穷多次。因此 \(\limsup b_n=1,\ \liminf b_n=-1\)。

（三）令 \(c_n=\frac1n\)。由 \(c_n\to0\)，每个子列均趋于 0，故 \(\limsup c_n=\liminf c_n=0\)。`,
      m`求 \(a_n=2+\cos\frac{2n\pi}{3}+\frac1n\) 的上、下极限。`,
      m`当 \(3\mid n\) 时，\(a_n=3+\frac1n\to3\)。在其余两类余数中，\(a_n=\frac32+\frac1n\to\frac32\)。每个收敛子列至少包含无穷多个同余类中的项，其极限只能取这两个数。因此 \(\limsup a_n=3,\ \liminf a_n=\frac32\)。`],
    [164,P,'上极限相加的等号条件',
      m`设 \((a_n),(b_n)\) 有界。证明 \(\limsup(a_n+b_n)\le\limsup a_n+\limsup b_n\)。若 \(a_n\) 收敛，证明取等号。`,
      '用最终上界处理不等式。在收敛的情形里，可选择 bₙ 接近上极限的子列，并沿它同时取 aₙ 的极限。',
      m`（1）记 \(A=\limsup a_n,\ B=\limsup b_n\)。给定 \(\varepsilon>0\)，对充分大的 \(n\)，
\[
a_n<A+\tfrac\varepsilon2,\qquad
b_n<B+\tfrac\varepsilon2.
\]
于是 \(a_n+b_n<A+B+\varepsilon\)，从而其上极限至多为 \(A+B+\varepsilon\)。令 \(\varepsilon\downarrow0\)，得 \(\limsup(a_n+b_n)\le A+B\)。

（2）若 \(a_n\to A\)，取 \(b_{n_k}\to B\) 的子列。则 \(a_{n_k}\to A\)，故 \(a_{n_k}+b_{n_k}\to A+B\)。这表明 \(A+B\) 是和列的聚点，所以上极限不小于 \(A+B\)。与（1）合并得等号。`,
      m`给出两列有界且均不收敛的数列，使上极限相加的不等式严格成立。`,
      m`令 \(a_n\) 在 3 的倍数处取 1，其他处取 0。令 \(b_n\) 在余数为 1 时取 1，其他处取 0。两列上极限均为 1，但 \(a_n+b_n\in\{0,1\}\) 且 1 出现无穷次，所以上极限为 1，小于 \(1+1\)。`],
  ]);

  window.addTextbookQuestions('7.2','exercise',[
    [165,C,'按余数与夹逼求上下极限',
      m`求下列数列的上、下极限。
（1）\(1+(-1)^n\)。
（2）\((-1)^n\frac{n}{2n+1}\)。
（3）\(2n+1\)。
（4）\(\frac{2n}{n+1}\sin\frac{n\pi}{4}\)。
（5）\(\frac{n^2+1}{n}\sin\frac{\pi}{n}\)。
（6）\(\sqrt[n]{|\cos\frac{n\pi}{3}|}\)。`,
      '处理交错和周期因子时选出逼近两个端值的子列。能先求出全列极限时，上、下极限等于同一值。',
      m`（1）偶数项等于 2，奇数项等于 0，两值都出现无穷次，且无其他项值。故 \(\limsup a_n=2,\ \liminf a_n=0\)。

（2）有 \(|a_n|=\frac n{2n+1}<\frac12\)，且
\[\begin{aligned}
a_{2k} &= \tfrac{2k}{4k+1}\to\tfrac12,\\
a_{2k-1} &= -\tfrac{2k-1}{4k-1}\to-\tfrac12 .
\end{aligned}\]
故 \(\limsup a_n=\frac12,\ \liminf a_n=-\frac12\)。

（3）任给 \(M\in\mathbb R\)，所有 \(n>\frac{M-1}{2}\) 满足 \(2n+1>M\)。所以 \(a_n\to+\infty\)，上、下极限均为 \(+\infty\)。

（4）因 \(|\sin\frac{n\pi}{4}|\le1\)，有 \(|a_n|\le\frac{2n}{n+1}<2\)。取 \(n=8k+2\)，正弦等于 1，得子列极限 2。取 \(n=8k+6\)，正弦等于 \(-1\)，得子列极限 \(-2\)。故 \(\limsup a_n=2,\ \liminf a_n=-2\)。

（5）由正弦基本极限，
\[
a_n=\pi\left(1+\tfrac1{n^2}\right)
\frac{\sin(\tfrac{\pi}{n})}{\tfrac{\pi}{n}}\to\pi.
\]
因此 \(\limsup a_n=\liminf a_n=\pi\)。

（6）\(|\cos\frac{n\pi}{3}|\) 只能取 1 或 \(\frac12\)。于是
\[
(\tfrac12)^{\frac1n}\le a_n\le1 .
\]
下界等于 \(\exp(-\frac{\ln2}{n})\to1\)，由夹逼知 \(a_n\to1\)，上、下极限均为 1。`,
      m`求 \(\sqrt[n]{|\sin(\tfrac{n\pi}{4})|}\) 的上、下极限。`,
      m`绝对值正弦在 \(n=4k\) 时为 0，而在 \(n=4k+2\) 时为 1。所有项都在 \([0,1]\)，且子列分别恒等于 0 和 1，所以上极限为 1，下极限为 0。`,source(1)],
    [165,P,'上下极限的最终保号',
      m`设 \((a_n)\) 有界。证明（1）若 \(\liminf a_n>0\)，则最终 \(a_n>0\)。（2）若 \(\limsup a_n<0\)，则最终 \(a_n<0\)。`,
      '把上、下极限与零的间距折半，得到对充分大下标统一有效的符号不等式。',
      m`（1）令 \(L=\liminf a_n>0\)，取 \(\varepsilon=\frac L2>0\)。由下极限的刻画，存在 \(N\)，使
\[
a_n>L-\varepsilon=\tfrac L2>0.
\]

（2）令 \(U=\limsup a_n<0\)，取 \(\varepsilon=-\frac U2>0\)。由上极限的刻画，存在 \(N\)，使
\[
a_n<U+\varepsilon=\tfrac U2<0.
\]
故两种假设分别给出题设所需的最终符号。`,
      m`设有界数列 \(a_n\ge0\)，且 \(a_n>0\) 对无穷多项成立。能否推出 \(\liminf a_n>0\)？若要求每项都正，结论会变吗？`,
      m`两种条件都不足。取 \(a_n=\frac1n\)，每项都严格大于 0，但全列极限及下极限均为 0。`,source(2)],
    [165,P,'上下极限的运算',
      m`设 \((a_n),(b_n)\) 有界，证明下列各式。
（1）\(\liminf a_n=-\limsup(-a_n)\)。
（2）\(\liminf a_n+\liminf b_n\le\liminf(a_n+b_n)\)。
（3）若 \(a_n,b_n>0\)，则
\[\begin{aligned}
(\liminf a_n)(\liminf b_n)&\le\liminf(a_nb_n),\\
(\limsup a_n)(\limsup b_n)&\ge\limsup(a_nb_n).
\end{aligned}\]
（4）若 \(a_n>0,\ \liminf a_n>0\)，则 \(\limsup\frac1{a_n}=\frac1{\liminf a_n}\)。`,
      '负号颠倒聚点的顺序。和及积先估计统一的尾部界。倒数取等号需要选逼近下极限的子列。',
      m`（1）设 \(L=\liminf a_n\)。对子列 \(a_{n_k}\to x\)，有 \(-a_{n_k}\to-x\)。反过来若 \(-a_{n_k}\to y\)，则 \(a_{n_k}\to-y\)。故 \((-a_n)\) 的聚点都是 \((a_n)\) 聚点的相反数，其最大者为 \(-L\)，即所求等式。

（2）记 \(L_a=\liminf a_n,\ L_b=\liminf b_n\)。任给 \(\varepsilon>0\)，充分大的 \(n\) 有 \(a_n>L_a-\frac\varepsilon2,\ b_n>L_b-\frac\varepsilon2\)。所以 \(a_n+b_n>L_a+L_b-\varepsilon\)，取下极限得 \(\liminf(a_n+b_n)\ge L_a+L_b-\varepsilon\)。令 \(\varepsilon\downarrow0\)，得所证。

（3）仍记 \(L_a,L_b\) 为下极限，且由正性知二者非负。对任意 \(\varepsilon>0\)，充分大的 \(n\) 满足
\[\begin{aligned}
a_n&\ge \max(0,L_a-\varepsilon),\\
b_n&\ge \max(0,L_b-\varepsilon).
\end{aligned}\]
右侧非负，故乘积的下极限至少为 \(\max(0,L_a-\varepsilon)\max(0,L_b-\varepsilon)\)。令 \(\varepsilon\downarrow0\) 得第一式。

再记 \(U_a=\limsup a_n,\ U_b=\limsup b_n\)。两者均非负。充分大的 \(n\) 满足 \(0<a_n<U_a+\varepsilon,\ 0<b_n<U_b+\varepsilon\)，故乘积的上极限至多为 \((U_a+\varepsilon)(U_b+\varepsilon)\)。令 \(\varepsilon\downarrow0\) 得第二式。

（4）设 \(L=\liminf a_n>0\)，取 \(0<\varepsilon<L\)。当 \(n\) 充分大时 \(a_n>L-\varepsilon>0\)，所以
\[
\limsup\tfrac1{a_n}\le\tfrac1{L-\varepsilon}.
\]
令 \(\varepsilon\downarrow0\) 得上界 \(\frac1L\)。又有子列 \(a_{n_k}\to L>0\)，其倒数子列趋于 \(\frac1L\)。故上极限至少为 \(\frac1L\)，合并得等号。`,
      m`给出正有界数列 \(a_n,b_n\)，使 \(\liminf(a_nb_n)>(\liminf a_n)(\liminf b_n)\)。`,
      m`令 \(a_{2k}=1,\ a_{2k-1}=3,\ b_{2k}=3,\ b_{2k-1}=1\)。两个下极限都是 1，但每个乘积都是 3，因此 \(3>1\)。`,source(3)],
    [165,P,'单调数列的上、下极限',
      m`设 \((a_n)\) 递增，证明 \(\limsup a_n=\liminf a_n\)。`,
      '递增数列有上界时使用单调有界定理，无上界时直接使用趋于正无穷的定义。',
      m`若 \((a_n)\) 有上界，由单调有界定理 \(a_n\to L=\sup\{a_n:n\ge1\}\)。所有子列都趋于 \(L\)，故上、下极限均为 \(L\)。

若 \((a_n)\) 无上界，给定 \(M\in\mathbb R\)，存在 \(N\) 使 \(a_N>M\)。对每个 \(n\ge N\) 有 \(a_n\ge a_N>M\)，所以 \(a_n\to+\infty\)，上、下极限同为 \(+\infty\)。`,
      m`设 \((a_n)\) 不一定单调，但从某一项起递减。证明其上、下极限相等，并说明何时为 \(-\infty\)。`,
      m`删去有限项不影响上、下极限，设从第一项递减。若有下界，单调有界定理给有限极限，故两者同等于该极限。若无下界，对每个 \(M\) 可选 \(N\) 使 \(a_N<M\)，则 \(n\ge N\) 时 \(a_n\le a_N<M\)，故两者均为 \(-\infty\)。反过来，若两者等于 \(-\infty\)，下界显然不能存在。`,source(4)],
    [165,P,'用倒数上极限判断收敛',
      m`设 \(a_n>0\)，且 \((\limsup a_n)(\limsup\frac1{a_n})=1\)。证明 \((a_n)\) 收敛。`,
      '等式右端是有限的正数，先确定两个因子只能是有限正数；再将倒数的上极限改写为原数列下极限的倒数。',
      m`设 \(U=\limsup a_n,\ V=\limsup\frac1{a_n}\)。二者非负。乘积等于 1，所以 \(0<U<+\infty,\ 0<V<+\infty\)。确实，若某因子为零且另一因子有限则积为零，若某因子为无穷且另一因子为正则积为无穷，而 \(0\cdot(+\infty)\) 无定义。

由 \(U<\infty\)，尾部满足 \(a_n<U+1\)，所以 \((a_n)\) 有界。又充分大的 \(n\) 满足 \(\frac1{a_n}<V+1\)，于是
\[
\liminf a_n\ge\tfrac1{V+1}>0 .
\]
按习题第 3 题（4），\(V=\frac1{\liminf a_n}\)，故
\[
1=UV=\frac{\limsup a_n}{\liminf a_n}.
\]
所以上、下极限相等且有限，数列收敛。`,
      m`若正数列满足 \((\limsup a_n)(\limsup\frac1{a_n})=2\)，还能推出收敛吗？`,
      m`不能。令偶数项 \(a_{2k}=2\)，奇数项 \(a_{2k-1}=1\)。则 \(\limsup a_n=2,\ \limsup\frac1{a_n}=1\)，乘积为 2，但两条子列极限分别为 2 和 1，故不收敛。`,source(5)],
    [166,P,'上下极限保不等式',
      m`证明定理 7.8。设 \((a_n),(b_n)\) 有界，且最终 \(a_n\le b_n\)。证明上极限与下极限分别保序，并推出最终有 \(\alpha\le a_n\le\beta\) 时的常数界。`,
      '用 bₙ 的最终上界控制 aₙ 的上极限，再用 aₙ 的最终下界控制 bₙ 的下极限。',
      m`设 \(B=\limsup b_n\)，任给 \(\varepsilon>0\)，对充分大的 \(n\) 有 \(a_n\le b_n<B+\varepsilon\)，故 \(\limsup a_n\le B+\varepsilon\)。令 \(\varepsilon\downarrow0\)，得 \(\limsup a_n\le\limsup b_n\)。

设 \(A=\liminf a_n\)。当 \(n\) 充分大时 \(b_n\ge a_n>A-\varepsilon\)，故 \(\liminf b_n\ge A-\varepsilon\)。令 \(\varepsilon\downarrow0\)，得 \(\liminf a_n\le\liminf b_n\)。

若最终 \(\alpha\le a_n\le\beta\)，对常数列和 \(a_n\) 分别应用这两条性质，再用最小聚点不超过最大聚点，得到
\[
\begin{aligned}
&\alpha\le\liminf a_n,\\
&\liminf a_n\le\limsup a_n\le\beta.
\end{aligned}
\]`,
      m`若 \((a_n),(b_n)\) 有界，且 \(a_n\le b_n+\frac1n\) 最终成立，证明 \(\limsup a_n\le\limsup b_n\)。`,
      m`给定 \(\varepsilon>0\)，尾部的 \(b_n<\limsup b_n+\frac\varepsilon2\) 且 \(\frac1n<\frac\varepsilon2\)，因此 \(a_n<\limsup b_n+\varepsilon\)。取上极限再令 \(\varepsilon\downarrow0\) 即得。`,source(6)],
    [166,P,'尾部上、下确界',
      m`证明定理 7.9。对有界实数列 \((x_n)\)，证明尾部上确界的极限等于上极限，尾部下确界的极限等于下极限。`,
      '每一项尾部上确界必须包含后来逼近上极限的项，但足够靠后的尾部也受统一上界控制。下确界需反转两种估计。',
      m`设 \(U=\limsup x_n\)，\(M_n=\sup\{x_k:k\ge n\}\)。任给 \(\varepsilon>0\)，存在 \(N\)，使 \(k\ge N\) 时 \(x_k<U+\frac\varepsilon2\)。故 \(n\ge N\) 时 \(M_n\le U+\frac\varepsilon2\)。又有无穷多 \(k\) 使 \(x_k>U-\frac\varepsilon2\)，故每个尾部都含这样的 \(k\)，于是 \(M_n>U-\frac\varepsilon2\)。由此
\[
\lim_{n\to\infty}M_n=U .
\]

设 \(L=\liminf x_n\)，\(m_n=\inf\{x_k:k\ge n\}\)。给定 \(\varepsilon>0\)，充分大的 \(k\) 有 \(x_k>L-\frac\varepsilon2\)，故充分大的 \(n\) 满足 \(m_n\ge L-\frac\varepsilon2\)。又有无穷多 \(k\) 使 \(x_k<L+\frac\varepsilon2\)，于是每个尾部都含这样的 \(k\)，故 \(m_n<L+\frac\varepsilon2\)。所以
\[
\lim_{n\to\infty}m_n=L .
\]
由极限的唯一性，这两个极限式也分别刻画上、下极限。`,
      m`用尾部上下确界求 \(a_n=\frac1{2+\sin(\frac{n\pi}{2})}+\frac1n\) 的上、下极限。`,
      m`每个尾部都含正弦值为 \(-1\) 的项，所以上确界 \(M_n\ge1\)。对 \(k\ge n\)，有 \(a_k\le1+\frac1n\)，故 \(M_n\to1\)。所有项均大于 \(\frac13\)，且每个尾部含一列正弦值为 1 的项，其极限为 \(\frac13\)。故每个尾部的下确界为 \(\frac13\)。由定理 7.9，上、下极限分别为 \(1,\frac13\)。`,source(7)],
  ]);
})();
