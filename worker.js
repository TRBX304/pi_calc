/**
 * Web Workerのメイン関数
 * メインスレッドから試行回数を受け取り、モンテカルロ計算を実行する。
 */
self.onmessage = (event) => {
    // event.data はメインスレッドから送られた「このワーカーが計算する試行回数」
    const iterations = event.data;
    let pointsInCircle = 0;

    // モンテカルロ法による円周率計算
    for (let i = 0; i < iterations; i++) {
        // xとyは [-1, 1] の範囲で乱数を生成
        // Math.random() は [0, 1) なので、* 2 - 1 で [-1, 1) に変換
        const x = Math.random() * 2 - 1; 
        const y = Math.random() * 2 - 1; 

        // 原点からの距離の2乗 (x^2 + y^2) が 1 以下なら円内
        if (x * x + y * y <= 1) {
            pointsInCircle++;
        }
    }

    // 計算結果（円の中に入った点の数）をメインスレッドに送り返す
    self.postMessage(pointsInCircle);
};