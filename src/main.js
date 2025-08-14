import lottie from 'lottie-web';

const LOTTIE_FILE_PATH = '/src/';

let currentAnimation = null;
const container = document.getElementById('lottie-container');

function loadLottieAnimation() {
    if (currentAnimation) {
        currentAnimation.destroy();
        currentAnimation = null;
    }

    container.innerHTML = '';

    try {
        currentAnimation = lottie.loadAnimation({
            container: container,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: LOTTIE_FILE_PATH,
            rendererSettings: {
                preserveAspectRatio: 'xMidYMid slice',
                clearCanvas: true,
                context: null,
                scaleMode: 'noScale',
                runExpressions: false
            }
        });

        currentAnimation.addEventListener('error', (error) => {
            console.error('Lottie読み込みエラー:', error);
        });

        currentAnimation.addEventListener('renderFrameError', (error) => {
            console.warn('フレーム描画エラー:', error);
        });

        currentAnimation.addEventListener('DOMLoaded', () => {
            console.log('Lottieアニメーションが読み込まれました');
        });

    } catch (error) {
        console.error('エラー:', error);
        container.innerHTML = '<p style="color: red;">エラーが発生しました</p>';
    }
}

loadLottieAnimation();

console.log('Lottie Test環境が準備できました');