# QSM - Draw Objects For GPU System
## GPUのシステムをjsで再現！
## 英語、ライセンスは下 / English, license is bottom

## Thx Pages / 使用した公開用ページ
- https://www.cloudflare.com/ja-jp/products/pages/
- https://github.com

## 推奨ツール、js
- vscode拡張機能 LiveServer [ https://vscode.dev || https://code.visualstudio.com/download　]
- Stats.js 
  - script: https://cdnjs.cloudflare.com/ajax/libs/stats.js/r16/Stats.min.js
  - import: https://cdnjs.cloudflare.com/ajax/libs/stats.js/r18/Stats.min.js

## 最新版モデル
- r1 Version
- ```<script src="https://qsmlibs.pages.dev/r1/script.js"></script>```
- ```import { WebStandardGPU } from "https://qsmlibs.pages.dev/r1/module.js"```

## QSM機能解説
- new WebStandardGPU(cvs: HTMLCanvasElement, UsagePixelInt: Number || 4);
  <strong>
    - WebStandardGPUを作成する。UsagePixelIntにはwindow.innerWidth、window.innerHeightに対してピクセルサイズ調整を行う。
  </strong>

- WebStandardGPU.resizeRenderer()
  <strong>
    - 画面サイズを現在の適性サイズに設定する。
  </strong>

- WebStandardGPU.setBackground([r, g, b, a]: NumberArray)
  <strong>
    - レンダラーを指定したrgba値で塗りつぶす
  </strong>

- WebStandardGPU.setPixelPosition([r, g, b, a]: NumberArray, x: Number, y: Number)
  <strong>
    - レンダラーのx,yピクセル目を指定したrgba値で塗る。
  </strong>

- WebStandardGPU.setShader(Cliend: EventHandrer, [r, g, b, a]: NumberArray)
  <strong>
    - Cliendで渡されたハンドラー型条件式を満たすピクセルをrgba値で塗りつぶす
  </strong>

- WebStandardGPU.updateRenderer()
  <strong>
    - レンダラーを更新する
  </strong>

# English

## Thx Pages / Used Hosting Services
- https://www.cloudflare.com/ja-jp/products/pages/
- https://github.com

## Recommended Tools & JS
- VS Code Extension LiveServer [ https://vscode.dev || https://code.visualstudio.com/download ]
- Stats.js 
  - script: https://cdnjs.cloudflare.com/ajax/libs/stats.js/r16/Stats.min.js
  - import: https://cdnjs.cloudflare.com/ajax/libs/stats.js/r18/Stats.min.js

## Latest Model
- r1 Version
- ```<script src="https://qsmlibs.pages.dev/r1/script.js"></script>```
- ```import { WebStandardGPU } from "https://qsmlibs.pages.dev/r1/module.js"```

## QSM Feature Explanation
- new WebStandardGPU(cvs: HTMLCanvasElement, UsagePixelInt: Number || 4);
  <strong>
    - Creates a WebStandardGPU instance. UsagePixelInt adjusts the pixel size relative to window.innerWidth and window.innerHeight.
  </strong>

- WebStandardGPU.resizeRenderer()
  <strong>
    - Sets the screen size to the current optimal size.
  </strong>

- WebStandardGPU.setBackground([r, g, b, a]: NumberArray)
  <strong>
    - Fills the renderer with the specified rgba value.
  </strong>

- WebStandardGPU.setPixelPosition([r, g, b, a]: NumberArray, x: Number, y: Number)
  <strong>
    - Paints the pixel at (x, y) on the renderer with the specified rgba value.
  </strong>

- WebStandardGPU.setShader(Cliend: EventHandler, [r, g, b, a]: NumberArray)
  <strong>
    - Fills pixels that satisfy the handler conditional expression passed in Cliend with the rgba value.
  </strong>

- WebStandardGPU.updateRenderer()
  <strong>
    - Updates the renderer.
  </strong>

## License / ライセンス, 詳細表示
MIT License 

2026 / 11 / 28 cloudflare
q: d6bwDImjSliWSPdONqWUZ5z16UQOOQNcc3FkIp2q