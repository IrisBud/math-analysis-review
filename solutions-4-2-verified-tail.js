(() => {
  const q=window.REVIEW_SOLUTIONS;
  const source='参考文件名标注第五版的《教材习题详解》上册习题 4.2 第 13—16 题，印刷第 170—171 页（PDF 第 63—64 页）；完整题面已与第六版对照，资料封面版次仍待独立确认。';
  q['4.2:exercise:13']={
    type:'proof',
    statement:String.raw`证明：\(f(x)=x^2\) 在 \([a,b]\) 上一致连续，但在 \((-\infty,+\infty)\) 上不一致连续。`,
    focus:'闭区间一致连续定理与一致连续定义的否定；固定误差，按任意 δ 构造远处两点。',
    reference:'华师大第六版上册 §4.2 一致连续定理、例 9 和习题第 13 题，印刷第 78、80、82 页（PDF 第 91、93、95 页）。',
    solutionSource:source,
    solution:String.raw`在闭区间用定理。在全实轴上用无穷远处的一对近点，使平方差仍保持远离 0。

在闭区间 \([a,b]\)，\(x^2\) 连续，故由闭区间一致连续定理得一致连续。

在 \(\mathbb R\) 上取 \(x_n=n,\ y_n=n+\frac1n\)，有
\[\begin{aligned}
|x_n-y_n|&=\tfrac1n\to0,\\
|y_n^2-x_n^2|&=2+\tfrac1{n^2}\to2.
\end{aligned}\]
两列点距趋零而函数值差不趋零，由一致连续的数列判别法，\(x^2\) 在 \(\mathbb R\) 上不一致连续。`,
    exam:String.raw`在闭区间 \([a,b]\)，\(x^2\) 连续，故由闭区间一致连续定理得一致连续。

在 \(\mathbb R\) 上取 \(x_n=n,\ y_n=n+\frac1n\)，有
\[\begin{aligned}
|x_n-y_n|&=\tfrac1n\to0,\\
|y_n^2-x_n^2|&=2+\tfrac1{n^2}\to2.
\end{aligned}\]
两列点距趋零而函数值差不趋零，由一致连续的数列判别法，\(x^2\) 在 \(\mathbb R\) 上不一致连续。`,
    guidance:'闭区间内可以直接核对定理条件；全实轴无界，不能套用该定理。远处平方函数变化快，所以给定点距上限后，把两点共同移得足够远，就能固定住至少为 1 的函数值差。',
    variantDeferred:true,
    verification:'六版第 13 题与标注五版答案印刷第 170 页已对照；反例的固定误差、任意 δ 和严格距离经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:14']={
    type:'proof',
    statement:String.raw`设函数 \(f\) 在区间 \(I\) 上满足利普希茨（Lipschitz）条件：存在常数 \(L>0\)，对任意 \(x',x''\in I\) 都有
\[
|f(x')-f(x'')|\le L|x'-x''|.
\]
证明 \(f\) 在 \(I\) 上一致连续。`,
    focus:'由统一线性估计直接构造 δ，注意 L 为与两点无关的固定正数。',
    reference:'华师大第六版上册 §4.2 一致连续定义与习题第 14 题，印刷第 78、82 页（PDF 第 91、95 页）。',
    solutionSource:source,
    solution:String.raw`用一个对所有点都适用的 Lipschitz 上界，把误差除以固定常数 L 即得统一点距。

任给 \(\varepsilon>0\)。由于 \(L>0\) 固定，取 \(\delta=\frac\varepsilon L>0\)。对任意 \(x,y\in I\)，只要 \(|x-y|<\delta\)，便有
\[
\begin{aligned}
|f(x)-f(y)|&\le L|x-y|\\
&<L\delta=\varepsilon.
\end{aligned}
\]
同一个 \(\delta\) 适用于全部点对，因此 \(f\) 在 \(I\) 上一致连续。`,
    exam:String.raw`任给 \(\varepsilon>0\)。由于 \(L>0\) 固定，取 \(\delta=\frac\varepsilon L>0\)。对任意 \(x,y\in I\)，只要 \(|x-y|<\delta\)，便有
\[
\begin{aligned}
|f(x)-f(y)|&\le L|x-y|\\
&<L\delta=\varepsilon.
\end{aligned}
\]
同一个 \(\delta\) 适用于全部点对，因此 \(f\) 在 \(I\) 上一致连续。`,
    guidance:'题设已把函数值差统一压在点距的 L 倍以下。要让这个上界小于 ε，只需将点距限制在 ε 除以 L 以下；这里同一个 L 必须对整个区间有效。',
    variantDeferred:true,
    verification:'六版第 14 题与标注五版答案印刷第 171 页对照；固定 L、全区间两点与 δ 选取经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:15']={
    type:'proof',
    statement:String.raw`证明：\(\sin x\) 在 \((-\infty,+\infty)\) 上一致连续。`,
    focus:'和差化积和 \(|\sin t|\le|t|\) 给出全实轴统一的点距估计。',
    reference:'华师大第六版上册 §3.1 例 4、§4.2 一致连续定义与习题第 15 题，印刷第 45、78、82 页（PDF 第 58、91、95 页）。',
    solutionSource:source,
    solution:String.raw`和差化积把两点的差值写进正弦，再把不超过 1 的余弦因子去掉。

任取 \(x,y\in\mathbb R\)。由和差化积及 \(|\sin t|\le|t|\)，
\[
\begin{aligned}
&|\sin x-\sin y|\\
&=2\left|\cos\tfrac{x+y}2\sin\tfrac{x-y}2\right|\\
&\le2\left|\sin\tfrac{x-y}2\right|\le |x-y|.
\end{aligned}
\]
给定 \(\varepsilon>0\)，取 \(\delta=\varepsilon\)，则 \(|x-y|<\delta\) 蕴含正弦值差小于 \(\varepsilon\)。故正弦在全实轴上一致连续。`,
    exam:String.raw`任取 \(x,y\in\mathbb R\)。由和差化积及 \(|\sin t|\le|t|\)，
\[
\begin{aligned}
&|\sin x-\sin y|\\
&=2\left|\cos\tfrac{x+y}2\sin\tfrac{x-y}2\right|\\
&\le2\left|\sin\tfrac{x-y}2\right|\le |x-y|.
\end{aligned}
\]
给定 \(\varepsilon>0\)，取 \(\delta=\varepsilon\)，则 \(|x-y|<\delta\) 蕴含正弦值差小于 \(\varepsilon\)。故正弦在全实轴上一致连续。`,
    guidance:'不要分别在每个点选择邻域；要找与点的位置无关的估计。和差化积把差转成“点距的一半”的正弦，再由正弦的绝对值不超过自变量绝对值完成控制。',
    variantDeferred:true,
    verification:'六版第 15 题与标注五版答案印刷第 171 页对照；统一估计和 δ 经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:16']={
    type:'proof',
    statement:String.raw`设函数 \(f\) 满足第 6 题的条件。证明：\(f\) 在 \([a,+\infty)\) 上一致连续。`,
    focus:'有限极限统一控制远端；闭区间一致连续控制有限部分，并处理两点跨越分界的情况。',
    reference:'华师大第六版上册 §4.2 一致连续定理、习题第 6、16 题，印刷第 80—82 页（PDF 第 93—95 页）。',
    solutionSource:source+' 第六题条件为半无限区间连续且无穷远处存在有限极限；以下补出跨分界点的统一 δ。',
    solution:String.raw`尾部的函数值都靠近同一个有限极限。将前段多延长一点，以同一个点距界覆盖跨界的点对。

设 \(f(x)\to L\in\mathbb R\)。任给 \(\varepsilon>0\)，取 \(A>a\)，使 \(x>A\) 时 \(|f(x)-L|<\frac\varepsilon2\)。\(f\) 在 \([a,A+1]\) 连续，故一致连续。设该闭区间内对应误差 \(\varepsilon\) 的阈值为 \(\delta_0>0\)，取 \(\delta=\min(1,\delta_0)\)。

若点对 \(x,y\) 均大于 \(A\)，有
\[
\begin{aligned}
&|f(x)-f(y)|\\
&\le|f(x)-L|+|f(y)-L|\\
&<\varepsilon.
\end{aligned}
\]
若至少有一点不大于 \(A\)，且 \(|x-y|<\delta\le1\)，两点都在 \([a,A+1]\)，由该闭段的一致连续性仍有 \(|f(x)-f(y)|<\varepsilon\)。故 \(f\) 在整个半轴上一致连续。`,
    exam:String.raw`设 \(f(x)\to L\in\mathbb R\)。任给 \(\varepsilon>0\)，取 \(A>a\)，使 \(x>A\) 时 \(|f(x)-L|<\frac\varepsilon2\)。\(f\) 在 \([a,A+1]\) 连续，故一致连续。设该闭区间内对应误差 \(\varepsilon\) 的阈值为 \(\delta_0>0\)，取 \(\delta=\min(1,\delta_0)\)。

若点对 \(x,y\) 均大于 \(A\)，有
\[
\begin{aligned}
&|f(x)-f(y)|\\
&\le|f(x)-L|+|f(y)-L|\\
&<\varepsilon.
\end{aligned}
\]
若至少有一点不大于 \(A\)，且 \(|x-y|<\delta\le1\)，两点都在 \([a,A+1]\)，由该闭段的一致连续性仍有 \(|f(x)-f(y)|<\varepsilon\)。故 \(f\) 在整个半轴上一致连续。`,
    guidance:'尾部每个函数值都靠近同一个 L，所以任意两个尾部函数值互相靠近；有限部分则用闭区间定理。多留出长度 1 的重叠区间，并要求点距小于 1，就能处理两个点分别落在分界两侧的情况。',
    variantDeferred:true,
    verification:'六版第 16 题及第 6 题的完整条件与标注五版答案印刷第 171 页对照；有限极限、尾部与跨界两点情况经首轮检查。题面、解答与练习已逐题复核。'
  };
})();

(() => {
  const q = window.REVIEW_SOLUTIONS;
  const R = String.raw;
  function add(n,focus,statement,solution,exam,guidance,source) {
    q['4.2:exercise:'+n]={type:'proof',focus,statement,solution,exam,guidance,
      reference:'华师大第六版上册 §4.2 习题，印刷第 82 页（PDF 第 95 页）。',
      solutionSource:source,verification:'第六版题面已对照，解答及练习已逐题复核。'};
  }
  const src=(n,p)=>'对照文件名标注第五版的答案资料习题 4.2 第 '+n+' 题，印刷第 '+p+' 页（PDF 第 '+(p-107)+' 页）。';
  function practice(n,variant,variantSolution) {
    Object.assign(q['4.2:exercise:'+n], {variant,variantSolution,
      variantSource:'自编，参照本题的关键条件。',variantDeferred:false});
  }
  const checks=['任意点距与固定误差','统一正的利普希茨常数与严格点距','和差化积与统一差估计','远端估计与跨界重叠区间'];
  for(let n=13;n<=16;n++){
    Object.assign(q['4.2:exercise:'+n],{
      solutionSource:src(n,n===13?170:171),
      verification:'第六版题面及对应答案资料已对照，已核算'+checks[n-13]+'及练习。'
    });
  }
  practice(13,R`设 \(h\) 在 \(\mathbb R\) 上一致连续。证明 \(g(x)=x^2+h(x)\) 不一致连续。`,
    R`若 \(g\) 一致连续，由习题 11 的差运算结论，\(g-h=x^2\) 也一致连续，与习题 13 矛盾。此处 \(h\) 不必有界，例如可以取 \(h(x)=x\)。`);
  practice(14,R`设 \(f:\mathbb R\to\mathbb R\)，存在 \(C>0\)，使任意 \(x,y\) 都满足 \(|f(x)-f(y)|\le C|x-y|^2\)。证明 \(f\) 是常值。`,
    R`任取 \(x<y\)，等分 \([x,y]\) 得分点 \(x_j=x+\frac jn(y-x)\)。由三角不等式，
\[|f(y)-f(x)|\le\sum_{j=1}^n C|x_j-x_{j-1}|^2=\frac{C(y-x)^2}{n}\longrightarrow0.\]
故任意两点函数值都相等。`);
  practice(15,R`构造点距趋于零但函数值差不趋于零的两列，证明 \(\cos(x^2)\) 在 \(\mathbb R\) 上不一致连续。`,
    R`取 \(x_n=\sqrt{2n\pi},\ y_n=\sqrt{(2n+1)\pi}\)。则
\[y_n-x_n=\frac{\pi}{\sqrt{(2n+1)\pi}+\sqrt{2n\pi}}\to0,\qquad \cos(x_n^2)-\cos(y_n^2)=2.\]
任给点距上限，充分靠后的点对满足该上限而函数值差恒为 2，故不一致连续。`);
  practice(16,R`设 \(f\) 在 \(\mathbb R\) 上连续，且 \(f(x)-x\) 在正、负无穷各有有限极限，两极限允许不同。证明 \(f\) 一致连续。`,
    R`记 \(g(x)=f(x)-x\)。给定 \(\varepsilon>0\)，选 \(M>1\) 使两侧尾部的 \(g\) 分别与各自极限相差小于 \(\frac{\varepsilon}{2}\)。在 \([-M-1,M+1]\) 用闭区间一致连续定理取误差 \(\varepsilon\) 对应的 \(\delta_0\)，令 \(\delta=\min\{1,\delta_0\}\)。点距小于 \(\delta\) 的两点若同在一侧尾部，函数值差由三角不等式小于 \(\varepsilon\)；否则都在扩大后的闭区间，两侧尾部之间的距离超过 1。故 \(g\) 一致连续，再与 \(x\mapsto x\) 相加即可。`);
  add(17,'介值定理与平移差',
    R`设 \(f\) 在 \([0,2a]\) 上连续，且 \(f(0)=f(2a)\)。证明存在 \(x_0\in[0,a]\)，使 \(f(x_0)=f(x_0+a)\)。`,
    R`在平移后仍有定义的区间上构造差函数，检查两个端点的差恰好互为相反数。

若 \(a=0\)，取 \(x_0=0\)。若 \(a>0\)，对 \(x\in[0,a]\) 令 \(H(x)=f(x+a)-f(x)\)。两自变量都在 \([0,2a]\)，故 \(H\) 在 \([0,a]\) 连续。又
\[
\begin{aligned}
&H(0)=f(a)-f(0),\\
&H(a)=f(2a)-f(a)=-H(0).
\end{aligned}
\]
若 \(H(0)=0\)，取 \(x_0=0\)。否则两端异号，由零点定理得到 \(x_0\in(0,a)\)，满足 \(H(x_0)=0\)，即 \(f(x_0)=f(x_0+a)\)。`,
    R`若 \(a=0\)，取 \(x_0=0\)。若 \(a>0\)，对 \(x\in[0,a]\) 令 \(H(x)=f(x+a)-f(x)\)。两自变量都在 \([0,2a]\)，故 \(H\) 在 \([0,a]\) 连续。又
\[
\begin{aligned}
&H(0)=f(a)-f(0),\\
&H(a)=f(2a)-f(a)=-H(0).
\end{aligned}
\]
若 \(H(0)=0\)，取 \(x_0=0\)。否则两端异号，由零点定理得到 \(x_0\in(0,a)\)，满足 \(H(x_0)=0\)，即 \(f(x_0)=f(x_0+a)\)。`,
    '先确定平移后仍在定义域的区间，再把等式转成连续函数的零点。',src(17,171));
  practice(17,R`设 \(a>0\)，\(f\) 在 \([0,2a]\) 连续。证明存在 \(x\in[0,a]\) 使 \(f(x+a)-f(x)=\frac{f(2a)-f(0)}2\)。`,
    R`令 \(H(x)=f(x+a)-f(x)\)。目标值是 \(H(0),H(a)\) 的平均，它介于两者之间，由介值定理可取到。`);
  add(18,'单调函数的值域缺口',
    R`设 \(f\) 为 \([a,b]\) 上的增函数，其值域为 \([f(a),f(b)]\)。证明 \(f\) 在 \([a,b]\) 上连续。`,
    R`单调函数的跳跃会在值域中留下缺口。分别排除左侧和右侧的缺口，也能覆盖两个端点。

若 \(a=b\)，结论直接成立。设 \(a<b\)。

对 \(c\in(a,b]\)，由单调性，左极限 \(L=\sup_{a\le x<c}f(x)\) 存在且 \(L\le f(c)\)。若 \(L<f(c)\)，取 \(L<t<f(c)\)。对 \(x<c\) 有 \(f(x)\le L<t\)，对 \(x\ge c\) 有 \(f(x)\ge f(c)>t\)，故该 \(t\) 无原像。但 \(f(a)\le L<t<f(c)\le f(b)\)，与题设值域矛盾。因此 \(f(c-)=f(c)\)。

对 \(c\in[a,b)\)，右极限 \(R=\inf_{c<x\le b}f(x)\ge f(c)\)。若 \(f(c)<R\)，取 \(f(c)<t<R\)。此时 \(x\le c\) 给 \(f(x)<t\)，\(x>c\) 给 \(f(x)>t\)，故 \(t\in[f(a),f(b)]\) 又无原像，矛盾。因此 \(f(c+)=f(c)\)。两边合并，得到内点连续和所需端点单侧连续。`,
    R`若 \(a=b\)，结论直接成立。设 \(a<b\)。

对 \(c\in(a,b]\)，由单调性，左极限 \(L=\sup_{a\le x<c}f(x)\) 存在且 \(L\le f(c)\)。若 \(L<f(c)\)，取 \(L<t<f(c)\)。对 \(x<c\) 有 \(f(x)\le L<t\)，对 \(x\ge c\) 有 \(f(x)\ge f(c)>t\)，故该 \(t\) 无原像。但 \(f(a)\le L<t<f(c)\le f(b)\)，与题设值域矛盾。因此 \(f(c-)=f(c)\)。

对 \(c\in[a,b)\)，右极限 \(R=\inf_{c<x\le b}f(x)\ge f(c)\)。若 \(f(c)<R\)，取 \(f(c)<t<R\)。此时 \(x\le c\) 给 \(f(x)<t\)，\(x>c\) 给 \(f(x)>t\)，故 \(t\in[f(a),f(b)]\) 又无原像，矛盾。因此 \(f(c+)=f(c)\)。两边合并，得到内点连续和所需端点单侧连续。`,
    '从跳跃留下的空隙中取一个值，用单调性排除它的全部原像。',src(18,171)+'本站补证端点。');
  practice(18,R`递减函数 \(f:[0,1]\to\mathbb R\) 的值域在 \([f(1),f(0)]\) 中稠密。证明 \(f\) 连续。`,
    R`令 \(g=-f\)。在任一点若 \(g\) 的一侧极限和点值不同，则二者之间是 \([g(0),g(1)]\) 内一个不含任何 \(g\) 值的开区间，与稠密性矛盾。端点只用区间内的一侧，所以 \(g\) 连续，\(f\) 也连续。`);
  add(19,'介值定理与有限平均',
    R`设 \(f\) 在 \([a,b]\) 上连续，\(x_1,\ldots,x_n\in[a,b]\)。证明存在 \(\xi\in[a,b]\) 使
\[f(\xi)=\frac1n\bigl(f(x_1)+\cdots+f(x_n)\bigr).\]`,
    R`对样本函数值求最小和最大。平均值位于二者之间，介值定理作用在两个相应自变量之间。

令 \(m=\min_{1\le j\le n}f(x_j)=f(x_i)\)，\(M=\max_{1\le j\le n}f(x_j)=f(x_k)\)。将 \(m\le f(x_j)\le M\) 对 \(j=1,\dots,n\) 相加并除以 \(n\)，得
\[
m\le A:=\tfrac1n\sum_{j=1}^{n}f(x_j)\le M .
\]
若 \(A=m\) 或 \(A=M\)，取对应的样本点即可。若 \(m<A<M\)，则 \(f\) 在以 \(x_i,x_k\) 为端点的闭区间连续，且 \(A\) 严格介于两端函数值之间。由介值定理，在该区间内存在 \(\xi\) 使 \(f(\xi)=A\)。由于该区间在 \([a,b]\) 内，结论成立。`,
    R`令 \(m=\min_{1\le j\le n}f(x_j)=f(x_i)\)，\(M=\max_{1\le j\le n}f(x_j)=f(x_k)\)。将 \(m\le f(x_j)\le M\) 对 \(j=1,\dots,n\) 相加并除以 \(n\)，得
\[
m\le A:=\tfrac1n\sum_{j=1}^{n}f(x_j)\le M .
\]
若 \(A=m\) 或 \(A=M\)，取对应的样本点即可。若 \(m<A<M\)，则 \(f\) 在以 \(x_i,x_k\) 为端点的闭区间连续，且 \(A\) 严格介于两端函数值之间。由介值定理，在该区间内存在 \(\xi\) 使 \(f(\xi)=A\)。由于该区间在 \([a,b]\) 内，结论成立。`,
    '平均的是函数值。可以先选样本的最小和最大函数值。',src(19,172));
  practice(19,R`设 \(f\) 在 \([a,b]\) 连续，且 \(f(p)<f(q)\)。证明每个正整数 \(n\ge2\) 都可选出 \(n\) 个互异点，使其函数值恰为从 \(f(p)\) 到 \(f(q)\) 的等差数列。`,
    R`令 \(v_j=f(p)+\frac{j}{n-1}(f(q)-f(p))\)，\(0\le j<n\)。每个 \(v_j\) 介于 \(f(p),f(q)\) 之间，介值定理保证可取到。由于这些值互异，其原像点也互异。`);
  add(20,'一致连续的分段拼接',
    R`证明 \(\cos\sqrt x\) 在 \([0,+\infty)\) 上一致连续。提示：按 \([0,1]\) 与 \([1,+\infty)\) 分段，依次估计余弦差与根式差。`,
    R`控余弦差先回到两个根式的差。大于 1 时有统一分母下界，再与闭段拼接。

在 \([0,1]\) 上，\(\sqrt x\) 连续，余弦在其值域连续，故复合函数连续并由闭区间定理一致连续。对 \(x,y\ge1\)，
\[
\begin{aligned}
&|\cos\sqrt x-\cos\sqrt y|\\
&\le|\sqrt x-\sqrt y|\\
&=\tfrac{|x-y|}{\sqrt x+\sqrt y}\le\tfrac12|x-y|.
\end{aligned}
\]
所以在 \([1,\infty)\) 上也一致连续。给定 \(\varepsilon>0\)，取两段分别控制 \(\frac\varepsilon2\) 的阈值的最小值。若两点在同段，函数值差小于 \(\frac\varepsilon2\)。若跨过 1，两点各自到 1 的距离都不超过点距，经过 1 作两次估计，函数值差小于 \(\varepsilon\)。由此得到全区间一致连续。

方法二：由习题 12 的全域估计 \(|\sqrt x-\sqrt y|\le\sqrt{|x-y|}\)，接上余弦差估计，直接取 \(\delta=\varepsilon^2\)。`,
    R`在 \([0,1]\) 上，\(\sqrt x\) 连续，余弦在其值域连续，故复合函数连续并由闭区间定理一致连续。对 \(x,y\ge1\)，
\[
\begin{aligned}
&|\cos\sqrt x-\cos\sqrt y|\\
&\le|\sqrt x-\sqrt y|\\
&=\tfrac{|x-y|}{\sqrt x+\sqrt y}\le\tfrac12|x-y|.
\end{aligned}
\]
所以在 \([1,\infty)\) 上也一致连续。给定 \(\varepsilon>0\)，取两段分别控制 \(\frac\varepsilon2\) 的阈值的最小值。若两点在同段，函数值差小于 \(\frac\varepsilon2\)。若跨过 1，两点各自到 1 的距离都不超过点距，经过 1 作两次估计，函数值差小于 \(\varepsilon\)。由此得到全区间一致连续。`,
    '按原书提示分段时，跨过接点的两点可以经过 1 作两次估计。',src(20,172)+'分段法补出跨界估计。');
  practice(20,R`设 \(g\) 在 \([0,+\infty)\) 满足 \(|g(u)-g(v)|\le3|u-v|\)。证明 \(g(\sqrt[3]x)\) 在该区间一致连续，并给出适用于误差 \(\varepsilon\) 的距离界。`,
    R`若 \(x\ge y\ge0\)，置 \(u=\sqrt[3]x,\ v=\sqrt[3]y\)。因 \(u^2+uv+v^2\ge(u-v)^2\)，得 \(x-y\ge(u-v)^3\)。交换两点也成立，故函数值差至多为 \(3\sqrt[3]{|x-y|}\)。取 \(\delta=(\frac\varepsilon3)^3\)。`);
  add(21,'一致连续的端点延拓',
    R`设 \(f\) 在有限开区间 \((a,b)\) 上连续。证明 \(f\) 在 \((a,b)\) 上一致连续的充要条件是 \(f(a+0)\)、\(f(b-0)\) 都存在且有限。`,
    R`充分性先补端点，必要性把任意近端点的两点比较，分别验证左右的柯西条件。

充分性：若 \(L_a=f(a+)\)、\(L_b=f(b-)\) 存在且有限，则定义 \(F=f\) 于 \((a,b)\)，并令 \(F(a)=L_a,\ F(b)=L_b\)。由题设内部连续及端点单侧极限，\(F\) 在 \([a,b]\) 连续。闭区间一致连续定理说明 \(F\) 一致连续，故其限制 \(f\) 也一致连续。

必要性：若 \(f\) 在 \((a,b)\) 一致连续，任给 \(\varepsilon>0\)，取统一的 \(\delta>0\) 且 \(\delta<b-a\)。只要 \(a<x,y<a+\delta\)，就有 \(|x-y|<\delta\)，从而 \(|f(x)-f(y)|<\varepsilon\)，由单侧柯西准则，\(f(a+)\) 存在且有限。对右端，若 \(b-\delta<x,y<b\)，同样有 \(|x-y|<\delta\)，故 \(|f(x)-f(y)|<\varepsilon\)。于是右端的单侧柯西条件也满足，\(f(b-)\) 存在且有限。`,
    R`充分性：若 \(L_a=f(a+)\)、\(L_b=f(b-)\) 存在且有限，则定义 \(F=f\) 于 \((a,b)\)，并令 \(F(a)=L_a,\ F(b)=L_b\)。由题设内部连续及端点单侧极限，\(F\) 在 \([a,b]\) 连续。闭区间一致连续定理说明 \(F\) 一致连续，故其限制 \(f\) 也一致连续。

必要性：若 \(f\) 在 \((a,b)\) 一致连续，任给 \(\varepsilon>0\)，取统一的 \(\delta>0\) 且 \(\delta<b-a\)。只要 \(a<x,y<a+\delta\)，就有 \(|x-y|<\delta\)，从而 \(|f(x)-f(y)|<\varepsilon\)，由单侧柯西准则，\(f(a+)\) 存在且有限。对右端，若 \(b-\delta<x,y<b\)，同样有 \(|x-y|<\delta\)，故 \(|f(x)-f(y)|<\varepsilon\)。于是右端的单侧柯西条件也满足，\(f(b-)\) 存在且有限。`,
    '必要性控制端点附近任意两点，充分性先补定义再用闭区间定理。',
    '所查答案资料印刷第 172 页（PDF 第 65 页）于习题 4.2 第 20 题后转入 4.3。本题独立解答。');
  practice(21,R`设 \(f\) 在 \((0,1)\) 上一致连续、处处为正，且 \(\inf_{0<x<1} f(x)=0\)。证明至少一个端点的单侧极限为 0，并举恰有一个端点极限为 0 的例子。`,
    R`由本题把 \(f\) 连续延拓到 \([0,1]\)。两端值非负，内部函数值又能任意接近 0，故闭区间最小值为 0。内部函数值严格为正，所以取得 0 的点必是端点。\(f(x)=x\) 的两端极限分别为 0 和 1。`);
})();
