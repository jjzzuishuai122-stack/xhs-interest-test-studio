import json
from pathlib import Path

import streamlit as st

st.set_page_config(
    page_title="兴趣测试量产工作台",
    page_icon="🪴",
    layout="wide",
    initial_sidebar_state="collapsed",
)

BASE_DIR = Path(__file__).parent


@st.cache_data(show_spinner=False)
def read_asset(filename):
    return (BASE_DIR / filename).read_text(encoding="utf-8")


def js_literal(value):
    # Prevent a "</" sequence inside a payload from closing the surrounding script tag.
    return json.dumps(value, ensure_ascii=False).replace("</", "<\\/")


def build_page(filename, inject=""):
    document = read_asset(filename)

    if filename == "index.html":
        document = document.replace(
            '<link rel="stylesheet" href="styles.css">',
            f"<style>{read_asset('styles.css')}</style>",
        )
        document = document.replace(
            '<script src="app.js"></script>',
            inject + f"<script>{read_asset('app.js')}</script>",
        )
    else:
        document = document.replace(
            '<link rel="stylesheet" href="quiz.css">',
            f"<style>{read_asset('quiz.css')}</style>",
        )
        document = document.replace(
            '<script src="quiz.js"></script>',
            inject + f"<script>{read_asset('quiz.js')}</script>",
        )

    return document


st.markdown(
    """
    <style>
    #MainMenu, footer, header[data-testid="stHeader"] {display: none;}
    .block-container {padding-top: 0.5rem; padding-bottom: 0.5rem; max-width: 1500px;}
    iframe {border-radius: 18px;}
    </style>
    """,
    unsafe_allow_html=True,
)

raw_test_param = st.query_params.get("test")
if isinstance(raw_test_param, list):
    test_param = raw_test_param[0] if raw_test_param else ""
else:
    test_param = raw_test_param or ""

if test_param:
    page = build_page(
        "quiz.html",
        inject=(
            "<script>window.__STREAMLIT_MODE__ = true;"
            f"window.__TEST_PARAM__ = {js_literal(test_param)};</script>"
        ),
    )
    st.components.v1.html(page, height=1500, scrolling=True)
else:
    page = build_page(
        "index.html",
        inject="<script>window.__STREAMLIT_MODE__ = true;</script>",
    )
    st.components.v1.html(page, height=1150, scrolling=True)
