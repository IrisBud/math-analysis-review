(() => {
 const R=String.raw, q=window.REVIEW_SOLUTIONS;
 const pages=['88','88','88','89','89','90–91','91','92'];
 function add(n,focus,statement,solution,exam,guidance,variant,variantSolution){
   const p=pages[n-1];
   const pdf=p.split('–').map(page=>Number(page)+13).join('–');
   q['5.1:example:'+n]={type:[1,5,7].includes(n)?'calculation':'proof',focus,statement,solution,exam,guidance,variant,variantSolution,
     reference:'华师大《数学分析》第六版上册 §5.1 例 '+n+'，印刷第 '+p+' 页（PDF 第 '+pdf+' 页）。',
     solutionSource:'对照第六版原书例题，补出未展开的步骤。',
     variantSource:'自编，依据本例所用的定义、条件或几何关系。',
     verification:'题面、答案资料与数学步骤已逐题核对。'};
 }
 add(1,'差商与切线斜率',
   R`求 \(f(x)=x^2\) 在 \(x=1\) 的导数及曲线在 \((1,1)\) 的切线。`,
   R`固定点取 \((1,1)\)，动点取 \((1+h,(1+h)^2)\)。两点不同，所以先算 \(h\ne0\) 时的割线斜率，再令 \(h\) 趋于零。

对 \(h\ne0\)，
\[
\begin{aligned}
&\frac{f(1+h)-f(1)}h\\
&=\frac{(1+h)^2-1}h=2+h.
\end{aligned}
\]
令 \(h\to0\)，得 \(f'(1)=2\)。曲线在 \((1,1)\) 的切线通过该点且斜率为 2，故
\[
y-1=2(x-1),\qquad y=2x-1.
\]`,
   R`对 \(h\ne0\)，
\[
\begin{aligned}
&\frac{f(1+h)-f(1)}h\\
&=\frac{(1+h)^2-1}h=2+h.
\end{aligned}
\]
令 \(h\to0\)，得 \(f'(1)=2\)。曲线在 \((1,1)\) 的切线通过该点且斜率为 2，故
\[
y-1=2(x-1),\qquad y=2x-1.
\]`,
   '先求过定点与邻点的割线斜率，再取极限。写切线时同时代入斜率和切点。',
   R`用导数定义求 \(y=x^3\) 在 \(x=2\) 的切线，并判断曲线在切点附近位于切线的哪一侧。`,
   R`\(\frac{(2+h)^3-8}{h}=12+6h+h^2\)，故切线 \(y=8+12(x-2)\)。曲线纵坐标减切线纵坐标等于 \(h^2(6+h)\)，在 \(0<|h|<1\) 时为正，所以两侧都在切线上方。`);
 add(2,'连续函数的尖点',
   R`证明 \(f(x)=|x|\) 在 0 不可导。`,
   R`这个函数在 0 连续，因为 \(\lim_{h\to0}|h|=0\)。求导还要考查增量与 \(h\) 的比值。左右增量的绝对值都是 \(|h|\)，但除以 \(h\) 后符号不同。

因 \(f(0)=0\)，对 \(h\ne0\) 有
\[
\begin{aligned}
&\frac{f(h)-f(0)}h\\&=\frac{|h|}h=\begin{cases}-1,&h<0,\\1,&h>0.\end{cases}
\end{aligned}
\]
所以 \(f'_-(0)=-1,\ f'_+(0)=1\)。两个单侧导数不等，故 \(f\) 在 0 不可导。`,
   R`因 \(f(0)=0\)，对 \(h\ne0\) 有
\[
\begin{aligned}
&\frac{f(h)-f(0)}h\\&=\frac{|h|}h=\begin{cases}-1,&h<0,\\1,&h>0.\end{cases}
\end{aligned}
\]
所以 \(f'_-(0)=-1,\ f'_+(0)=1\)。两个单侧导数不等，故 \(f\) 在 0 不可导。`,
   '先写点值，再拆左右差商。连续只控制差趋零，可导还要控制差的速度。',
   R`讨论 \(f(x)=|x|+cx\) 在 0 的可导性。是否存在实数 \(c\) 使它可导？`,
   R`左导数为 \(c-1\)，右导数为 \(c+1\)，始终相差 2。没有任何 \(c\) 能使它在 0 可导。`);
 add(3,'常数函数的导数',
   R`设 \(f(x)=C\)。说明其导数处处等于零。`,
   R`任意自变量增量都不改变函数值。因此每条割线斜率都是 0，极限也是 0。

任取 \(x_0\in\mathbb R\)。所有 \(h\ne0\) 均有
\[
\frac{f(x_0+h)-f(x_0)}h=\frac{C-C}h=0.
\]
令 \(h\to0\)，得 \(f'(x_0)=0\)。故导函数为 \(f'\equiv0\)。`,
   R`任取 \(x_0\in\mathbb R\)。所有 \(h\ne0\) 均有
\[
\frac{f(x_0+h)-f(x_0)}h=\frac{C-C}h=0.
\]
令 \(h\to0\)，得 \(f'(x_0)=0\)。故导函数为 \(f'\equiv0\)。`,
   '一旦增量恒为零，分母虽趋零，差商仍恒为零。',
   R`设 \(f(x)=C\) 当 \(x\ne0\)，另规定 \(f(0)=a\)。求使 \(f'(0)\) 存在的所有 \(a\)。`,
   R`差商为 \(\frac{C-a}{h}\)。若 \(a=C\)，它恒为 0。否则其绝对值随 \(h\to0\) 无界，不能有有限导数。所以仅 \(a=C\)，此时 \(f'(0)=0\)。`);
 add(4,'有理与无理两支的可导点',
   R`证明 \(f(x)=x^2D(x)\) 仅在 \(x=0\) 可导，其中 \(D\) 为狄利克雷函数。`,
   R`在非零点可以先用可导必连续排除。原点处仍须查导数，因乘上 \(x^2\) 后再除以 \(h\) 仍有一个趋零的因子。

（非零点）任取 \(x_0\ne0\)。由有理数、无理数的稠密性，可取 \(r_n\in\mathbb Q,\ s_n\notin\mathbb Q\) 且 \(r_n,s_n\to x_0\)。则
\[
\begin{aligned}
f(r_n)&=r_n^2\to x_0^2>0,\\
f(s_n)&=0\to0.
\end{aligned}
\]
两列极限不同，故 \(f\) 在 \(x_0\) 不连续，从而不可导。

（原点）因 \(f(0)=0\)，
\[
\begin{aligned}
&\left|\frac{f(h)-f(0)}h\right|\\&=|hD(h)|\le |h|\longrightarrow0.
\end{aligned}
\]
由夹逼知 \(f'(0)=0\)，所以 0 是唯一可导点。`,
   R`（非零点）任取 \(x_0\ne0\)。由有理数、无理数的稠密性，可取 \(r_n\in\mathbb Q,\ s_n\notin\mathbb Q\) 且 \(r_n,s_n\to x_0\)。则
\[
\begin{aligned}
f(r_n)&=r_n^2\to x_0^2>0,\\
f(s_n)&=0\to0.
\end{aligned}
\]
两列极限不同，故 \(f\) 在 \(x_0\) 不连续，从而不可导。

（原点）因 \(f(0)=0\)，
\[
\begin{aligned}
&\left|\frac{f(h)-f(0)}h\right|\\&=|hD(h)|\le |h|\longrightarrow0.
\end{aligned}
\]
由夹逼知 \(f'(0)=0\)，所以 0 是唯一可导点。`,
   '先用连续性排除大多数点。余下的点还必须直接验差商。',
   R`设 \(f(x)=(x-1)D(x)\)。确定它的全部连续点，并判断它是否有可导点。`,
   R`当 \(x_0\ne1\)，有理与无理支极限分别为 \(x_0-1\) 和 0，因而不连续。在 1 处 \(|f(x)|\le |x-1|\)，故连续；但差商为 \(D(1+h)\)，沿有理和无理的 \(1+h\) 取值分别恒为 1 和 0，仍不收敛。故没有可导点。`);
 add(5,'分段点的左右导数',
   R`设 \(f(x)=1-\cos x\) 当 \(x\ge0\)，\(f(x)=x\) 当 \(x<0\)。讨论 \(f\) 在 0 处的左、右导数与导数。`,
   R`左右都要减去实取点值 \(f(0)\)。半角公式消去右差商中的三角增量，可直接用 \(|\sin u|\le |u|\) 给出趋零估计。

因 \(f(0)=0\)，当 \(h<0\) 时，差商为 \(\frac{h-0}h=1\)，所以 \(f'_-(0)=1\)。

当 \(h>0\) 时，
\[
\begin{aligned}
&0\le\frac{f(h)-f(0)}h\\
&=\frac{2\sin^2(\tfrac h2)}h\le\tfrac h2\longrightarrow0,
\end{aligned}
\]
所以 \(f'_+(0)=0\)。两侧导数不等，故 \(f'(0)\) 不存在。`,
   R`因 \(f(0)=0\)，当 \(h<0\) 时，差商为 \(\frac{h-0}h=1\)，所以 \(f'_-(0)=1\)。

当 \(h>0\) 时，
\[
\begin{aligned}
&0\le\frac{f(h)-f(0)}h\\
&=\frac{2\sin^2(\tfrac h2)}h\le\tfrac h2\longrightarrow0,
\end{aligned}
\]
所以 \(f'_+(0)=0\)。两侧导数不等，故 \(f'(0)\) 不存在。`,
   '两个方向都应减同一个真实点值。右边可用半角公式，左边直接约去增量。',
   R`设 \(f(x)=\sin x-cx\) 当 \(x\ge0\)，\(f(x)=x^2\) 当 \(x<0\)。求使它在 0 可导的 \(c\)，并求导数。`,
   R`左差商为 \(h\to0\)，右差商为 \(\frac{\sin h}h-c\to1-c\)。两侧都有限且相等当且仅当 \(c=1\)，此时导数为 0。`);
 add(6,'用定义得到基本求导公式',
   R`证明（1）\((x^n)'=nx^{n-1}\)，\(n\) 为正整数；（2）\((\sin x)'=\cos x,\ (\cos x)'=-\sin x\)；（3）\((\log_a x)'=\frac{\log_a e}{x}\)，其中 \(a>0,\ a\ne1,\ x>0\)，并给出自然对数公式。`,
   R`三种差商分别使用二项式公式、正弦基本极限、对数基本极限。对数的自变量为正，须先限制原增量。

（1）当 \(n=1\) 时，差商恒为 1。设 \(n\ge2\)，对 \(h\ne0\) 用二项式公式，
\[\begin{aligned}
&\frac{(x+h)^n-x^n}h\\
&=nx^{n-1}+\sum_{j=2}^n\binom nj x^{n-j}h^{j-1}.
\end{aligned}\]
有限和的每项都含 \(h\) 的正次幂，故 \(h\to0\) 时差商趋于 \(nx^{n-1}\)。

（2）对 \(h\ne0\)，和差化积给出
\[\begin{aligned}
&\frac{\sin(x+h)-\sin x}h\\
&=\cos(x+\tfrac h2)\frac{\sin(\tfrac h2)}{\tfrac h2},\\[3pt]
&\frac{\cos(x+h)-\cos x}h\\
&=-\sin(x+\tfrac h2)\frac{\sin(\tfrac h2)}{\tfrac h2}.
\end{aligned}\]
因 \(\lim_{t\to0}\frac{\sin t}t=1\)，且正弦、余弦连续，取极限分别得 \(\cos x\) 与 \(-\sin x\)。

（3）设 \(x>0,\ a>0,\ a\ne1\)，并取 \(0<|h|<x\)，使 \(x+h>0\)。令 \(t=\tfrac hx\)，则 \(t\to0\) 且
\[\begin{aligned}
&\frac{\log_a(x+h)-\log_a x}h\\
&=\frac{1}{x\ln a}\frac{\ln(1+t)}t\\
&\longrightarrow\frac{1}{x\ln a}=\frac{\log_a e}x.
\end{aligned}\]
这里用了 \(\lim_{t\to0}\frac{\ln(1+t)}t=1\)。取 \(a=e\)，得 \((\ln x)'=\tfrac1x\)。`,
   R`（1）当 \(n=1\) 时，差商恒为 1。设 \(n\ge2\)，对 \(h\ne0\) 用二项式公式，
\[\begin{aligned}
&\frac{(x+h)^n-x^n}h\\
&=nx^{n-1}+\sum_{j=2}^n\binom nj x^{n-j}h^{j-1}.
\end{aligned}\]
有限和的每项都含 \(h\) 的正次幂，故 \(h\to0\) 时差商趋于 \(nx^{n-1}\)。

（2）对 \(h\ne0\)，和差化积给出
\[\begin{aligned}
&\frac{\sin(x+h)-\sin x}h\\
&=\cos(x+\tfrac h2)\frac{\sin(\tfrac h2)}{\tfrac h2},\\[3pt]
&\frac{\cos(x+h)-\cos x}h\\
&=-\sin(x+\tfrac h2)\frac{\sin(\tfrac h2)}{\tfrac h2}.
\end{aligned}\]
因 \(\lim_{t\to0}\frac{\sin t}t=1\)，且正弦、余弦连续，取极限分别得 \(\cos x\) 与 \(-\sin x\)。

（3）设 \(x>0,\ a>0,\ a\ne1\)，并取 \(0<|h|<x\)，使 \(x+h>0\)。令 \(t=\tfrac hx\)，则 \(t\to0\) 且
\[\begin{aligned}
&\frac{\log_a(x+h)-\log_a x}h\\
&=\frac{1}{x\ln a}\frac{\ln(1+t)}t\\
&\longrightarrow\frac{1}{x\ln a}=\frac{\log_a e}x.
\end{aligned}\]
这里用了 \(\lim_{t\to0}\frac{\ln(1+t)}t=1\)。取 \(a=e\)，得 \((\ln x)'=\tfrac1x\)。`,
   '三个差商分别化为二项式、正弦基本极限和对数基本极限。',
   R`不用复合求导法则，按定义证明 \(F(x)=\ln(1+|x|)\) 在 0 不可导，并求 \(F\) 在 \(x\ne0\) 的导数。`,
   R`在 0，差商 \(\frac{\ln(1+|h|)}{|h|}\frac{|h|}h\) 两侧分别趋于 1 和 \(-1\)。若 \(x\ne0\)，充分小的 \(h\) 不改变 \(x\) 的符号，令 \(s=\operatorname{sgn}x\)，则 \(|x+h|-|x|=sh\)。差商为 \(\frac{s}{1+|x|}\frac{\ln(1+t)}t\)，其中 \(t=\frac{sh}{1+|x|}\)，极限为 \(\frac{s}{1+|x|}\)。`);
 add(7,'切线与法线的零斜率情形',
   R`求 \(y=x^3\) 在曲线上任一点 \(P=(x_0,y_0)\) 的切线和法线。`,
   R`切线速度方向 \( (1,3x_0^2)\) 与法线方向可以垂直表示。只有切线斜率非零时，才用斜率乘积等于 \(-1\) 写法线。

因 \(y_0=x_0^3\)，切线斜率为 \(\left.(x^3)'\right|_{x=x_0}=3x_0^2\)，所以切线为
\[
y-y_0=3x_0^2(x-x_0).
\]
当 \(x_0\ne0\) 时，垂直斜率为 \(-\tfrac1{3x_0^2}\)，故法线为
\[
y-y_0=-\tfrac{x-x_0}{3x_0^2}.
\]
当 \(x_0=0\) 时，切线为 \(y=0\)，过原点的垂线为 \(x=0\)，即此时的法线。`,
   R`因 \(y_0=x_0^3\)，切线斜率为 \(\left.(x^3)'\right|_{x=x_0}=3x_0^2\)，所以切线为
\[
y-y_0=3x_0^2(x-x_0).
\]
当 \(x_0\ne0\) 时，垂直斜率为 \(-\tfrac1{3x_0^2}\)，故法线为
\[
y-y_0=-\tfrac{x-x_0}{3x_0^2}.
\]
当 \(x_0=0\) 时，切线为 \(y=0\)，过原点的垂线为 \(x=0\)，即此时的法线。`,
   '法线斜率公式只用于切线斜率非零；水平切线对应竖直法线。',
   R`在 \(y=x^3\) 上找出法线与直线 \(y=-\frac13x+2\) 平行的全部切点。`,
   R`所求法线不是竖直线，因此 \(x_0\ne0\)。解 \(-\frac1{3x_0^2}=-\frac13\) 得 \(x_0=\pm1\)，两切点为 \((1,1)\) 和 \((-1,-1)\)。`);
 add(8,'单侧导数与局部保号',
   R`证明若 \(f'_+(x_0)>0\)，则存在 \(\delta>0\) 使 \(x_0<x<x_0+\delta\) 时 \(f(x)>f(x_0)\)。`,
   R`右导数控制的是右侧差商。用导数的一半作为误差，就能给增量得到一个显式正下界。

令 \(L=f'_+(x_0)>0\)。按右导数定义，存在 \(\delta>0\)，使 \(0<h<\delta\) 时
\[
\left|\frac{f(x_0+h)-f(x_0)}h-L\right|<\tfrac L2 .
\]
故差商大于 \(\tfrac L2\)。乘以 \(h>0\) 得
\[
f(x_0+h)-f(x_0)>\tfrac L2h>0.
\]
令 \(h=x-x_0\)，即得 \(x_0<x<x_0+\delta\) 时 \(f(x)>f(x_0)\)。`,
   R`令 \(L=f'_+(x_0)>0\)。按右导数定义，存在 \(\delta>0\)，使 \(0<h<\delta\) 时
\[
\left|\frac{f(x_0+h)-f(x_0)}h-L\right|<\tfrac L2 .
\]
故差商大于 \(\tfrac L2\)。乘以 \(h>0\) 得
\[
f(x_0+h)-f(x_0)>\tfrac L2h>0.
\]
令 \(h=x-x_0\)，即得 \(x_0<x<x_0+\delta\) 时 \(f(x)>f(x_0)\)。`,
   '先让差商保号，再根据增量的方向判断函数值的高低。',
   R`设 \(f\) 在 \(x_0\) 的左右导数均存在，且 \(f'_-(x_0)<0<f'_+(x_0)\)。证明 \(x_0\) 是严格极小值点，并举例说明在该点可以不可导。`,
   R`对充分小的负增量，差商为负，乘以负增量后 \(f(x_0+h)-f(x_0)>0\)。对正增量，差商为正，同样得正的函数值差。因此取严格极小值。例如 \(f(x)=|x-x_0|\)，两个单侧导数为 \(-1,1\)，故不可导。`);
})();
