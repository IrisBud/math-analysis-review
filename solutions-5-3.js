(() => {
  const R = String.raw;
  const bookPages = {example:['103','103–104'], exercise:['104','104','104','104','104','104']};
  const answerPages = ['188','188','188–189','189','189','189'];

  function add(kind, n, type, focus, statement, solution, exam, guidance, variant, variantSolution) {
    const page = bookPages[kind][n-1];
    const pdf = page.split('–').map(value => Number(value)+13).join('–');
    window.REVIEW_SOLUTIONS['5.3:' + kind + ':' + n] = {
      type, focus, statement, solution, exam, guidance, variant, variantSolution,
      reference:'华师大《数学分析》第六版上册 §5.3，印刷第 '+page+' 页（PDF 第 '+pdf+' 页）。',
      solutionSource: kind === 'example' ? '对照第六版例题并补足方向条件。' : '对照答案资料印刷第 '+answerPages[n-1]+' 页。斜率式失效时直接用切向量或割线。',
      variantSource:'自编，练习本题的参数或几何条件。',
      verification:'题面、答案资料与数学步骤已逐题核对。'
    };
  }

  add('example', 1, 'calculation', '椭圆的参数斜率',
    R`由上半椭圆 \(x=a\cos t,\ y=b\sin t,\ 0<t<\pi\) 确定 \(y=y(x)\)，求其导数，其中 \(a,b>0\)。`,
    R`固定参数 \(t\) 所在区间。\(\sin t>0\) 使横坐标严格单调，因此由参数定义的曲线可在该区间写成 \(y(x)\)。在切线斜率中，分子和分母都是对参数求导。

因为 \(a>0\) 且 \(0<t<\pi\)，
\[
\begin{aligned}
x'(t)&=-a\sin t<0,\\
y'(t)&=b\cos t.
\end{aligned}
\]
横坐标函数连续严格递减且导数非零，故可取可导的反参数 \(t=t(x)\)。于是
\[
\begin{aligned}
&\tfrac{\mathrm dy}{\mathrm dx}=\tfrac{y'(t)}{x'(t)}\\
&=-\tfrac ba\cot t,\qquad 0<t<\pi.
\end{aligned}
\]`,
    R`因为 \(a>0\) 且 \(0<t<\pi\)，
\[
\begin{aligned}
x'(t)&=-a\sin t<0,\\
y'(t)&=b\cos t.
\end{aligned}
\]
横坐标函数连续严格递减且导数非零，故可取可导的反参数 \(t=t(x)\)。于是
\[
\begin{aligned}
&\tfrac{\mathrm dy}{\mathrm dx}=\tfrac{y'(t)}{x'(t)}\\
&=-\tfrac ba\cot t,\qquad 0<t<\pi.
\end{aligned}
\]`,
    '先确认参数分母非零。对 x 求导与对参数求导需要区分。',
    R`下半椭圆 \(x=3\cos t,\ y=2\sin t,\ \pi<t<2\pi\) 在 \(x=\frac32\) 处的切线斜率是多少？`,
    R`唯一参数 \(t=\frac{5\pi}{3}\)。\(\frac{dy}{dx}=-\frac23\cot t=\frac{2}{3\sqrt3}\)。`);

  add('example', 2, 'proof', '对数螺线的径向角',
    R`证明对数螺线 \(r=e^{\frac{\theta}{2}}\) 各点的切线与向径夹角恒定。`,
    R`向径和垂直向径都随参数旋转。把切向量写成这两个单位方向的组合，直接比较切线与向径，无需先求切线相对于坐标轴的斜率。

设 \(e_r=(\cos\theta,\sin\theta)\)，\(e_\theta=(-\sin\theta,\cos\theta)\)。因 \(e_r'=e_\theta\)，位置向量 \(R=r e_r\) 的导数为
\[
R'=r'e_r+r e_\theta .
\]
这里 \(r=e^{\frac\theta2}>0,\ r'=\tfrac r2>0\)，故 \(R'\ne0\)，其径向与横向分量均为正。切向量与向径的夹角 \(\varphi\in(0,\tfrac\pi2)\) 满足
\[
\tan\varphi=\tfrac r{r'}=2 .
\]
故 \(\varphi=\arctan2\)，与 \(\theta\) 无关。`,
    R`设 \(e_r=(\cos\theta,\sin\theta)\)，\(e_\theta=(-\sin\theta,\cos\theta)\)。因 \(e_r'=e_\theta\)，位置向量 \(R=r e_r\) 的导数为
\[
R'=r'e_r+r e_\theta .
\]
这里 \(r=e^{\frac\theta2}>0,\ r'=\tfrac r2>0\)，故 \(R'\ne0\)，其径向与横向分量均为正。切向量与向径的夹角 \(\varphi\in(0,\tfrac\pi2)\) 满足
\[
\tan\varphi=\tfrac r{r'}=2 .
\]
故 \(\varphi=\arctan2\)，与 \(\theta\) 无关。`,
    '把切向量分解到向径和垂直向径两个方向。',
    R`对于 \(r=e^{-2\theta}\)，求沿参数增加方向的切向量与向径的有向角，并求切线与向径所在直线的锐角。`,
    R`分量为 \((-2r,r)\)，落在第二象限。有向角为 \(\pi-\arctan\frac12\)，相应两直线的锐角为 \(\arctan\frac12\)。`);

  add('exercise', 1, 'calculation', '参数导数商及消参复查',
    R`求 \(\frac{dy}{dx}\)。(1) \(x=\cos^4t,\ y=\sin^4t\)，在 \(t=\frac\pi3\) 处。(2) \(x=\frac t{1+t},\ y=\frac{1-t}{1+t}\)，其中 \(t>0\)。`,
    R`每问先算两个参数导数。只有横坐标导数非零处，才用比值求曲线斜率。

（1）对 \(t\) 求导有
\[
\begin{aligned}
x'&=-4\cos^3t\sin t,\\
y'&=4\sin^3t\cos t.
\end{aligned}
\]
在 \(t=\tfrac\pi3\) 时 \(\sin t\cos t\ne0\)，故 \(x'\ne0\)，得
\[
\left.\tfrac{\mathrm dy}{\mathrm dx}\right|_{t=\frac\pi3}
=-\tan^2(\tfrac\pi3)=-3.
\]

（2）对 \(t>0\)，
\[\begin{aligned}
x'&=\tfrac{1+t-t}{(1+t)^2}
=\tfrac1{(1+t)^2}>0,\\
y'&=\tfrac{-(1+t)-(1-t)}{(1+t)^2}
=-\tfrac2{(1+t)^2}.
\end{aligned}\]
故 \(\tfrac{\mathrm dy}{\mathrm dx}=\tfrac{y'}{x'}=-2\)。`,
    R`（1）对 \(t\) 求导有
\[
\begin{aligned}
x'&=-4\cos^3t\sin t,\\
y'&=4\sin^3t\cos t.
\end{aligned}
\]
在 \(t=\tfrac\pi3\) 时 \(\sin t\cos t\ne0\)，故 \(x'\ne0\)，得
\[
\left.\tfrac{\mathrm dy}{\mathrm dx}\right|_{t=\frac\pi3}
=-\tan^2(\tfrac\pi3)=-3.
\]

（2）对 \(t>0\)，
\[\begin{aligned}
x'&=\tfrac{1+t-t}{(1+t)^2}
=\tfrac1{(1+t)^2}>0,\\
y'&=\tfrac{-(1+t)-(1-t)}{(1+t)^2}
=-\tfrac2{(1+t)^2}.
\end{aligned}\]
故 \(\tfrac{\mathrm dy}{\mathrm dx}=\tfrac{y'}{x'}=-2\)。`,
    '对 t 分别求导即可。若两个分式分母相同，也可尝试先消参。',
    R`若 \(x=\frac{t-1}{t+1},\ y=\frac{3t+1}{t+1},\ t>0\)，求 \(\frac{dy}{dx}\) 并确定 \(x\) 的取值范围。`,
    R`\(y=x+2\)，故导数为 1。又 \(x=1-\frac2{t+1}\)，从 \(t>0\) 得 \(x\in(-1,1)\)。`);

  add('exercise', 2, 'calculation', '摆线指定参数的斜率',
    R`设 \(x=a(t-\sin t),\ y=a(1-\cos t)\)，求 \(t=\frac\pi2\) 和 \(t=\pi\) 的 \(\frac{dy}{dx}\)。`,
    R`摆线的尺度因子可在两个参数导数的比值中约去。先确认曲线没有退化，再检查指定点分母非零。

当 \(a\ne0\)，\(x'=a(1-\cos t)\)，\(y'=a\sin t\)。

（\(t=\tfrac\pi2\)）此时 \(x'=a\ne0,\ y'=a\)，故 \(\tfrac{\mathrm dy}{\mathrm dx}=1\)。

（\(t=\pi\)）此时 \(x'=2a\ne0,\ y'=0\)，故 \(\tfrac{\mathrm dy}{\mathrm dx}=0\)。

若 \(a=0\)，两个坐标恒为零，曲线退化，无法由此参数表示确定切线斜率。`,
    R`当 \(a\ne0\)，\(x'=a(1-\cos t)\)，\(y'=a\sin t\)。

（\(t=\tfrac\pi2\)）此时 \(x'=a\ne0,\ y'=a\)，故 \(\tfrac{\mathrm dy}{\mathrm dx}=1\)。

（\(t=\pi\)）此时 \(x'=2a\ne0,\ y'=0\)，故 \(\tfrac{\mathrm dy}{\mathrm dx}=0\)。

若 \(a=0\)，两个坐标恒为零，曲线退化，无法由此参数表示确定切线斜率。`,
    '先对参数求导，再代指定参数。a 为零时不能约去。',
    R`当 \(a>0\) 时求该摆线在 \(t=\frac{3\pi}2\) 处的切线方程。`,
    R`切点为 \(\bigl(a(\frac{3\pi}2+1),a\bigr)\)，斜率为 \(-1\)。切线为 \(y-a=-[x-a(\frac{3\pi}2+1)]\)。`);

  add('exercise', 3, 'calculation', '参数曲线的切线与法线',
    R`曲线 \(x=1-t^2,\ y=t-t^2\)。在 (1) \(t=1\)，(2) \(t=\frac{\sqrt2}{2}\) 处分别求切线、法线方程。`,
    R`同时计算切点与切向量。两点的横纵向分量均非零，可以用负倒数写法线的斜率。

对参数求导有 \(x'=-2t,\ y'=1-2t\)。指定两点的 \(x'\ne0\)，故切线斜率为 \(m=\tfrac{2t-1}{2t}\)。

（1）\(t=1\) 时，切点为 \((0,0)\)，\(m=\tfrac12\ne0\)，法线斜率为 \(-2\)。因此切线 \(y=\tfrac x2\)，法线 \(y=-2x\)。

（2）\(t=\tfrac{\sqrt2}{2}\) 时，切点为 \((\tfrac12,b)\)，其中 \(b=\tfrac{\sqrt2-1}{2}\)。此时 \(m=\tfrac{\sqrt2-1}{\sqrt2}\ne0\)，法线斜率为 \(-\tfrac{\sqrt2}{\sqrt2-1}\)。由点斜式，两线分别为
\[\begin{aligned}
y-b&=\tfrac{\sqrt2-1}{\sqrt2}(x-\tfrac12),\\
y-b&=-\tfrac{\sqrt2}{\sqrt2-1}(x-\tfrac12).
\end{aligned}\]`,
    R`对参数求导有 \(x'=-2t,\ y'=1-2t\)。指定两点的 \(x'\ne0\)，故切线斜率为 \(m=\tfrac{2t-1}{2t}\)。

（1）\(t=1\) 时，切点为 \((0,0)\)，\(m=\tfrac12\ne0\)，法线斜率为 \(-2\)。因此切线 \(y=\tfrac x2\)，法线 \(y=-2x\)。

（2）\(t=\tfrac{\sqrt2}{2}\) 时，切点为 \((\tfrac12,b)\)，其中 \(b=\tfrac{\sqrt2-1}{2}\)。此时 \(m=\tfrac{\sqrt2-1}{\sqrt2}\ne0\)，法线斜率为 \(-\tfrac{\sqrt2}{\sqrt2-1}\)。由点斜式，两线分别为
\[\begin{aligned}
y-b&=\tfrac{\sqrt2-1}{\sqrt2}(x-\tfrac12),\\
y-b&=-\tfrac{\sqrt2}{\sqrt2-1}(x-\tfrac12).
\end{aligned}\]`,
    '切点与斜率分别由参数求得。斜率为零或无限时用几何方向处理法线。',
    R`曲线 \(x=t^2,\ y=t+t^2\)，求 \(t=0\) 处的切线和法线。`,
    R`切点 \((0,0)\)，切向量 \((0,1)\) 沿竖直方向，故切线 \(x=0\)，法线 \(y=0\)。`);

  add('exercise', 4, 'proof', '圆渐开线的法线距离',
    R`设 \(a>0\)。证明曲线 \(x=a(\cos t+t\sin t),\ y=a(\sin t-t\cos t)\) 上各点的法线到原点的距离等于 \(a\)。`,
    R`法线可写成其法向量和点坐标的内积，这一写法涵盖水平与竖直情形。参数导数同时为零时改用割线极限。

（\(t\ne0\)）对参数求导，
\[
(x',y')=at(\cos t,\sin t)\ne(0,0).
\]
所以法线上的点 \((X,Y)\) 满足
\[
\begin{aligned}
&X\cos t+Y\sin t\\
&=x\cos t+y\sin t\\
&=a(\cos^2t+\sin^2t)=a .
\end{aligned}
\]
其法向量长度为 1。原点到这条直线的距离是 \(|a|=a\)。

（\(t=0\)）切点为 \((a,0)\)。由基本三角极限，
\[
\begin{aligned}
&\tfrac{x-a}{at^2}\\
&=\tfrac{\cos t-1}{t^2}+\tfrac{\sin t}t\\
&\longrightarrow-\tfrac12+1=\tfrac12.
\end{aligned}
\]
对充分小的 \(t\ne0\)，\(\cos t\le\tfrac{\sin t}t\le1\)，故
\[
|y|\le a|t|(1-\cos t)=o(t^2).
\]
于是割线斜率 \(\tfrac{y}{x-a}\to0\)，切线水平，法线是 \(X=a\)，原点到它的距离仍为 \(a\)。`,
    R`（\(t\ne0\)）对参数求导，
\[
(x',y')=at(\cos t,\sin t)\ne(0,0).
\]
所以法线上的点 \((X,Y)\) 满足
\[
\begin{aligned}
&X\cos t+Y\sin t\\
&=x\cos t+y\sin t\\
&=a(\cos^2t+\sin^2t)=a .
\end{aligned}
\]
其法向量长度为 1。原点到这条直线的距离是 \(|a|=a\)。

（\(t=0\)）切点为 \((a,0)\)。由基本三角极限，
\[
\begin{aligned}
&\tfrac{x-a}{at^2}\\
&=\tfrac{\cos t-1}{t^2}+\tfrac{\sin t}t\\
&\longrightarrow-\tfrac12+1=\tfrac12.
\end{aligned}
\]
对充分小的 \(t\ne0\)，\(\cos t\le\tfrac{\sin t}t\le1\)，故
\[
|y|\le a|t|(1-\cos t)=o(t^2).
\]
于是割线斜率 \(\tfrac{y}{x-a}\to0\)，切线水平，法线是 \(X=a\)，原点到它的距离仍为 \(a\)。`,
    '一般点用方向向量的点积。参数导数同时为零时检查割线。',
    R`把原曲线整体平移向量 \((p,q)\)。求平移后法线到点 \((p,q)\) 的距离，并写出 \(t=0\) 的法线。`,
    R`平移后法线为 \((X-p)\cos t+(Y-q)\sin t=a\)，到 \((p,q)\) 的距离恒为 \(a\)。在 \(t=0\) 它为 \(X=p+a\)。`);

  add('exercise', 5, 'proof', '圆的切线方向与极角',
    R`证明圆 \(r=2a\sin\theta\)（\(a>0\)）上任一点的切线与向径的夹角等于向径的极角。说明向径在原点的情形。`,
    R`在正向径表示的半周内，先求沿参数增大方向的切向量，再取它与向径的夹角。若按两条直线的较小夹角约定，需要折到锐角范围。

取 \(0<\theta<\pi\)，此时 \(r>0\)。记 \(e_r=(\cos\theta,\sin\theta)\)、\(e_\theta=(-\sin\theta,\cos\theta)\)。由 \(e_r'=e_\theta\)，
\[
(r e_r)'=2a\cos\theta\,e_r+2a\sin\theta\,e_\theta .
\]
该向量长度为 \(2a>0\)。设它与向径的夹角为 \(\varphi\in[0,\pi]\)，则 \(\cos\varphi=\cos\theta\)，故 \(\varphi=\theta\)。这包含 \(\theta=\tfrac\pi2\) 时的直角。若取切线与向径所在直线的较小夹角，则为 \(\min(\theta,\pi-\theta)\)。

在 \(\theta=0,\pi\) 时曲线同到原点。圆在原点有切线，但零向径无方向，故此处没有所述夹角。`,
    R`取 \(0<\theta<\pi\)，此时 \(r>0\)。记 \(e_r=(\cos\theta,\sin\theta)\)、\(e_\theta=(-\sin\theta,\cos\theta)\)。由 \(e_r'=e_\theta\)，
\[
(r e_r)'=2a\cos\theta\,e_r+2a\sin\theta\,e_\theta .
\]
该向量长度为 \(2a>0\)。设它与向径的夹角为 \(\varphi\in[0,\pi]\)，则 \(\cos\varphi=\cos\theta\)，故 \(\varphi=\theta\)。这包含 \(\theta=\tfrac\pi2\) 时的直角。若取切线与向径所在直线的较小夹角，则为 \(\min(\theta,\pi-\theta)\)。

在 \(\theta=0,\pi\) 时曲线同到原点。圆在原点有切线，但零向径无方向，故此处没有所述夹角。`,
    '极角决定径向基底。用两个分量可以在正切未定义处保留结论。',
    R`令 \(r=2a\cos\theta\)（\(a>0\)），并取 \(-\frac\pi2<\theta<\frac\pi2\)。求沿参数增加的切向量相对向径的角。`,
    R`\((r',r)=2a(-\sin\theta,\cos\theta)=2a(\cos(\theta+\frac\pi2),\sin(\theta+\frac\pi2))\)，故所求角为 \(\theta+\frac\pi2\)。`);

  add('exercise', 6, 'calculation', '心形线的切线夹角与尖点',
    R`求心形线 \(r=a(1+\cos\theta)\) 的切线与切点向径间的夹角。取 \(a>0,\ 0\le\theta<2\pi\)。`,
    R`心形线在尖点处的切向量为零。其余各点可从非零切向量与向径的相对方向求角度，并根据角度约定给出结果。

当 \(\theta\ne\pi\)，有 \(r=a(1+\cos\theta)>0\)。在与向径同向和逆时针垂直向径的单位基底下，\(r e_r\) 的导数分量是
\[
\begin{aligned}
&(r',r)=(-a\sin\theta,a(1+\cos\theta))\\
&=2a\cos(\tfrac\theta2)\,V,\\
&V=(-\sin(\tfrac\theta2),\cos(\tfrac\theta2)).
\end{aligned}
\]
非零因子只影响向量的取向，不改变直线方向。切线相对于向径按模 \(\pi\) 的方向差为 \(\tfrac{\theta+\pi}{2}\)，转换到 \([0,\pi)\) 为
\[
\begin{cases}
\tfrac{\theta+\pi}{2}, &0\le\theta<\pi,\\
\tfrac{\theta-\pi}{2}, &\pi<\theta<2\pi.
\end{cases}
\]
因此两直线的较小夹角为 \(\tfrac{|\theta-\pi|}{2}\)，在 \(\theta=0\) 时是直角。若 \(\theta=\pi\)，割线的方向随 \(e_r\) 趋于极轴方向，故尖点的切线沿极轴，但零向径无方向，该点没有夹角。`,
    R`当 \(\theta\ne\pi\)，有 \(r=a(1+\cos\theta)>0\)。在与向径同向和逆时针垂直向径的单位基底下，\(r e_r\) 的导数分量是
\[
\begin{aligned}
&(r',r)=(-a\sin\theta,a(1+\cos\theta))\\
&=2a\cos(\tfrac\theta2)\,V,\\
&V=(-\sin(\tfrac\theta2),\cos(\tfrac\theta2)).
\end{aligned}
\]
非零因子只影响向量的取向，不改变直线方向。切线相对于向径按模 \(\pi\) 的方向差为 \(\tfrac{\theta+\pi}{2}\)，转换到 \([0,\pi)\) 为
\[
\begin{cases}
\tfrac{\theta+\pi}{2}, &0\le\theta<\pi,\\
\tfrac{\theta-\pi}{2}, &\pi<\theta<2\pi.
\end{cases}
\]
因此两直线的较小夹角为 \(\tfrac{|\theta-\pi|}{2}\)，在 \(\theta=0\) 时是直角。若 \(\theta=\pi\)，割线的方向随 \(e_r\) 趋于极轴方向，故尖点的切线沿极轴，但零向径无方向，该点没有夹角。`,
    '先由半角公式化简两个方向分量，再选定角度的取值约定。',
    R`心形线改为 \(r=a(1-\cos\theta)\)。指出尖点，并求 \(\theta=\frac\pi2\) 处切线与向径的较小夹角。`,
    R`尖点为 \(\theta=0\) 对应的原点。在 \(\theta=\frac\pi2\)，\(r'=a,r=a\)，两等正分量给出 \(\frac\pi4\)。`);
})();
