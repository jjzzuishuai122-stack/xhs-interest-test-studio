# 部署到 Streamlit Community Cloud

这个版本包含 `streamlit_app.py`，同一个地址会根据链接参数自动切换：

- 无参数：打开内容生成工作台
- `?test=gz...`：打开对应的答题页

## 前置条件

需要一个 GitHub 账号，用于存放代码和授权 Streamlit 部署。

## 部署步骤

1. 在 GitHub 新建一个仓库，公开或私有都可以。
2. 把下面这些文件上传到仓库根目录，不要套一层文件夹：

```text
streamlit_app.py
requirements.txt
index.html
styles.css
app.js
quiz.html
quiz.css
quiz.js
README.md
```

3. 打开 [Streamlit Community Cloud](https://streamlit.io/cloud)，用 GitHub 账号登录。
4. 点击 “Create app”，选择刚才的仓库、分支，主文件填写 `streamlit_app.py`。
5. 点击 “Deploy”，等待构建完成。
6. 打开部署后的地址，例如：

```text
https://你的应用.streamlit.app
```

7. 在工作台生成测试，点击 `↗`，复制的就是公网答题链接：

```text
https://你的应用.streamlit.app/?test=gz....
```

## 更新代码

以后修改代码后，把新文件推送到同一个 GitHub 仓库，Streamlit 会自动重新部署；也可以手动点击 “Rerun” 或 “Reboot app”。

## 注意事项

- 免费版应用闲置一段时间后会进入休眠，读者首次打开可能要等几秒。
- 答题数据压缩在 `?test=` 参数中，不需要数据库，也不会保存读者的答案。
- 该链接比普通短链长。复制时请用工作台里的“复制答题链接”按钮，避免在聊天软件中被截断。
- 如果只想本地预览，也可以直接双击 `index.html`，不影响公网部署。
