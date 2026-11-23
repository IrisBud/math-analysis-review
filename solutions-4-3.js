(() => {
  const R = String.raw;
  function add(kind,n,p,focus,statement,solution,exam,guidance,variant,variantSolution,variantSource,solutionSource) {
    window.REVIEW_SOLUTIONS['4.3:'+kind+':'+n]={
      type:kind==='example'&&n===1||kind==='exercise'&&n===2?'proof':'calculation',
      focus,statement,solution,exam,guidance,variant,variantSolution,variantSource,solutionSource,
      reference:'华师大《数学分析》第六版上册 §4.3，印刷第 '+p+' 页（PDF 第 '+(p+13)+' 页）。',
      verification:'原书题面与本页主解、练习已对照核算。'};
  }
  add('example',1,83,'正底数的变指数极限',
    R`设 \(\lim_{x\to x_0}u(x)=a>0\)，\(\lim_{x\to x_0}v(x)=b\)。证明 \(\lim_{x\to x_0}u(x)^{v(x)}=a^b\)。`,
    R`由 \(u(x)\to a>0\)，在充分小的去心邻域内 \(u(x)>\frac a2>0\)。对数的连续性给出 \(\ln u(x)\to\ln a\)，故 \(v(x)\ln u(x)\to b\ln a\)。再用指数函数连续性，
\[u(x)^{v(x)}=\exp(v(x)\ln u(x))\longrightarrow e^{b\ln a}=a^b.\]
整个论证只需去心邻域，无需改变原函数在 \(x_0\) 的取值。`,
    R`\(u(x)\) 最终为正，且 \(v(x)\ln u(x)\to b\ln a\)，故 \(u(x)^{v(x)}=e^{v(x)\ln u(x)}\to a^b\)。`,
    '正的极限保证最终可以取对数，然后把变指数问题化为乘积极限。',
    R`陈纪修版对应练习。求 \(\displaystyle\lim_{x\to x_0}\left(\frac{\sin x}{\sin x_0}\right)^{\frac1{x-x_0}}\)，其中 \(\sin x_0\ne0\)。`,
    R`在 \(x_0\) 附近底数为正。令 \(h=x-x_0\) 和 \(t=\frac{\sin(x_0+h)-\sin x_0}{\sin x_0}\)，则 \(t\to0\)，且
\[\frac{t}{h}=\frac{\cos x_0}{\sin x_0}\frac{\sin h}{h}+\frac{\cos h-1}{h}\to\cot x_0.\]
把 \(\frac{\ln(1+t)}t\) 在 \(t=0\) 连续补为 1，便可在所有充分靠近的去心点使用 \(\frac{\ln(1+t)}h=\left(\frac{\ln(1+t)}t\right)\frac th\)。对数趋于 \(\cot x_0\)，故原式趋于 \(e^{\cot x_0}\)。`,
    '陈纪修第三版上册 §3.2 习题 7(3)，印刷第 83 页（PDF 第 102 页）。使用本节例 2 的对数极限。','原书例 1。比较陈纪修第三版上册 §3.2 习题 7 的总命题，印刷第 83 页（PDF 第 102 页）。');
  add('example',2,84,'对数在 1 的一阶极限',
    R`求 \(\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x}\)。`,
    R`对充分小的 \(x\ne0\)，有 \(1+x>0\)。由 §3.4 的第二个重要极限及对数在 \(e\) 处的连续性，
\[\frac{\ln(1+x)}x=\ln\bigl((1+x)^{\frac1x}\bigr)\longrightarrow \ln e=1.\]`,
    R`由 \((1+x)^{\frac1x}\to e\) 和对数的连续性，得 \(\frac{\ln(1+x)}x\to1\)。`,
    '利用对数恒等式把分母移到指数上，检查底数正性。',
    R`求 \(\displaystyle\lim_{x\to0}\frac{\ln(1+x)+\ln(1-x)}{x^2}\)。`,
    R`当 \(|x|<1\) 时两个真数为正，先合并成 \(\ln(1-x^2)\)。令 \(t=-x^2\)，则原式为 \(-\frac{\ln(1+t)}t\)，极限为 \(-1\)。若在两项相加前各只保留其一阶项，会丢失这里的二阶项。`,
    '自编，考查合并对数后出现的二阶尺度。','原书例 2，使用 §3.4 的幂式基本极限。');
  add('example',3,84,'定义区间内连续代入',
    R`求 \(\displaystyle\lim_{x\to0}\frac{\ln(1+x^2)}{\cos x}\)。`,
    R`\(1+x^2>0\)，且 \(\cos x\) 在 0 的邻域内非零。由初等函数的连续性，商在 0 连续，直接代入得到 \(\frac{\ln1}{\cos0}=0\)。`,
    R`分母在 0 非零，初等函数商在此连续，故极限为 0。`,
    '代入前检查对数真数和分母。这里分母极限为 1，不需要按未定式处理。',
    R`求 \(f(x)=\frac1{\sqrt{\cos x}}\) 的全部定义区间，并判断 \(f\) 在这些区间上是否连续。`,
    R`根式在分母，须 \(\cos x>0\)，故定义域由 \((2k\pi-\frac\pi2,\,2k\pi+\frac\pi2)\)（\(k\in\mathbb Z\)）组成。各区间内平方根与倒数所需条件都满足，由初等函数连续性，\(f\) 在每个区间上连续。`,
    '陈纪修第三版上册 §3.2 习题 2(2)，印刷第 83 页（PDF 第 102 页），补写定义域说明。','原书例 3。');
  add('exercise',1,84,'代入、有理化与幂式极限',
    R`求下列极限。

（1）\(\displaystyle\lim_{x\to0}\frac{e^x\cos x+5}{1+x^2+\ln(1-x)}\)。

（2）\(\displaystyle\lim_{x\to+\infty}\left(\sqrt{x+\sqrt{x+\sqrt x}}-\sqrt x\right)\)。

（3）\(\displaystyle\lim_{x\to0^+}\left(\sqrt{\frac1x+\sqrt{\frac1x+\sqrt{\frac1x}}}-\sqrt{\frac1x-\sqrt{\frac1x+\sqrt{\frac1x}}}\right)\)。

（4）\(\displaystyle\lim_{x\to+\infty}\frac{\sqrt{x+\sqrt{x+\sqrt x}}}{\sqrt{x+1}}\)。

（5）\(\displaystyle\lim_{x\to0}(1+\sin x)^{\cot x}\)。`,
    R`（1）分母趋于 1，真数在 0 附近为正，直接代入得到 6。

（2）令 \(r=\sqrt{x+\sqrt x}\)。则 \(\frac r{\sqrt x}=\sqrt{1+\frac1{\sqrt x}}\to1\)，\(\frac rx\to0\)。有理化并同除以 \(\sqrt x\) 得
\[\sqrt{x+r}-\sqrt x=\frac{\frac r{\sqrt x}}{\sqrt{1+\frac rx}+1}\to\frac12.\]

（3）令 \(t=\frac1x\to+\infty\)，\(r=\sqrt{t+\sqrt t}\)。有 \(\frac r{\sqrt t}\to1\) 和 \(\frac rt\to0\)，故 \(t-r>0\) 最终成立。有理化得
\[\sqrt{t+r}-\sqrt{t-r}=\frac{2\frac r{\sqrt t}}{\sqrt{1+\frac rt}+\sqrt{1-\frac rt}}\longrightarrow1.\]

（4）令 \(r=\sqrt{x+\sqrt x}\)，有 \(\frac rx\to0\)。把分子、分母各提出 \(\sqrt x\)，得到 \(\frac{\sqrt{1+\frac rx}}{\sqrt{1+\frac1x}}\to1\)。

（5）底数在 0 附近为正。去心邻域内取对数，
\[\cot x\,\ln(1+\sin x)=\cos x\,\frac{\ln(1+\sin x)}{\sin x}\to1.\]
由指数函数连续性，原极限为 \(e\)。`,
    R`（1）直接代入得 6。（2）设 \(r=\sqrt{x+\sqrt{x}}\)，有 \(\frac r{\sqrt x}\to1,\ \frac rx\to0\)，有理化得 \(\frac{\frac r{\sqrt x}}{\sqrt{1+\frac rx}+1}\to\frac12\)。

（3）令 \(t=\frac1x,\ r=\sqrt{t+\sqrt t}\)，有理化得 \(\frac{2\frac r{\sqrt t}}{\sqrt{1+\frac rt}+\sqrt{1-\frac rt}}\to1\)。（4）同（2）定义 \(r\)，原式为 \(\frac{\sqrt{1+\frac rx}}{\sqrt{1+\frac1x}}\to1\)。

（5）取对数得 \(\cos x\frac{\ln(1+\sin x)}{\sin x}\to1\)，所以极限为 \(e\)。`,
    '前四问先辨认能否直接代入。根式差先有理化，并统一提取最大尺度。第（3）问同时检查减号所在根式最终有定义。',
    R`设 \(a\in\mathbb R\)，求 \(\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+x\ln(1+\frac ax)}-x\right)x\)。`,
    R`真数最终为正，且 \(x\ln(1+\frac ax)\to a\)（\(a=0\) 时恒为零）。故根号内最终为正。有理化并提出 \(x>0\) 得
\[\frac{x\ln(1+\frac ax)}{\sqrt{1+\frac1x\ln(1+\frac ax)}+1}\to\frac a2.\]`,
    '自编，将本节对数极限和无穷远根式差放在同一题中。','对照文件名标注第五版的答案资料习题 4.3 第 1 题，印刷第 172–173 页（PDF 第 65–66 页）。');
  add('exercise',2,84,'数列的变指数极限',
    R`设 \(\lim_{n\to\infty}a_n=a>0\)，\(\lim_{n\to\infty}b_n=b\)。证明 \(\lim_{n\to\infty}(a_n)^{b_n}=a^b\)。`,
    R`由 \(a_n\to a>0\)，从某项起 \(a_n>\frac a2\)，实数幂有定义。由对数连续性，\(\ln a_n\to\ln a\)，于是 \(b_n\ln a_n\to b\ln a\)。从而
\[(a_n)^{b_n}=e^{b_n\ln a_n}\longrightarrow e^{b\ln a}=a^b.\]
若前面有有限项未定义，可只考察尾列，或任意补这些有限项。`,
    R`\(a_n\) 最终为正，由 \(b_n\ln a_n\to b\ln a\) 和指数的连续性即得 \((a_n)^{b_n}\to a^b\)。`,
    '先用正极限保证尾项为正。实数变指数写成指数函数后，只需使用连续性与乘积法则。',
    R`设 \(a_n>0,\ a_n\to a>0\)、\(a\ne1\)，且 \(a_n^{b_n}\to L>0\)。证明 \(b_n\) 收敛并求极限，再说明为什么不能删去 \(a\ne1\)。`,
    R`由连续性，\(\ln(a_n^{b_n})\to\ln L\)，且 \(\ln a_n\to\ln a\ne0\)。尾部由
\[b_n=\frac{\ln(a_n^{b_n})}{\ln a_n}\longrightarrow\frac{\ln L}{\ln a}.\]
若 \(a_n=1\)，取 \(b_n=(-1)^n\)，则幂恒为 1，指数却发散，故 \(a\ne1\) 不能删去。`,
    '自编，研究本题条件下从幂极限反求指数的逆向问题。','对照文件名标注第五版的答案资料习题 4.3 第 2 题，印刷第 173 页（PDF 第 66 页）。');
})();
