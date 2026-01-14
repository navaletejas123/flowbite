import React, { useEffect, useState } from "react";
import classNames from "classnames";
import { renderToStaticMarkup } from "react-dom/server";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { darcula } from "react-syntax-highlighter/dist/esm/styles/prism";
import "./previewCode.scss";
import BlockSection from "../../components/block-section";

const PreviewCodeSection = ({
  Component,
  rawString_typeScript,
  rawString_React,
  rawString_HTML,
  title,
  description
}) => {
  const [selectBtn, setSelectBtn] = useState("preview");
  const [selectLang, setSelectLang] = useState("typeScript");
  const [CopyBtnFlag, setCopyBtnFlag] = useState(false);

  const [Code, setCode] = useState("");

  const handleSelectBtn = (val) => {
    if (val) {
      setSelectBtn(val);
    }
  };

  const handleSelectLang = (e, option) => {
    console.log("handleSelectLang => val", e?.target.value);
    setSelectLang(e?.target.value);
  };

  const getCode = () => {
    if (selectLang === "typeScript") {
      setCode(rawString_typeScript);
      return;
    } else if (selectLang === "html") {
      setCode(rawString_HTML);
      return;
    } else {
      setCode("Invalid Language select");
      return;
    }
  };

  useEffect(() => {
    if (selectLang) {
      getCode();
    }
  }, [selectLang]);

  const copyToClipboard = () => {
    const codeToCopy = Code;
    setCopyBtnFlag(true);

    console.log("copyToClipboard =>", codeToCopy);
    navigator.clipboard.writeText(codeToCopy).then(
      function () {
        console.log("Code copied to clipboard successfully!");
        // You can add a visual indication or a toast message here
        setTimeout(() => {
          setCopyBtnFlag(false);
        }, [3000]);
      },
      function (err) {
        console.error("Unable to copy code to clipboard", err);
      }
    );
  };

  return (
    <div className="relative     mx-auto pb-8  w-full max-w-container px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col">
        <nav
          aria-label="Breadcrumbs"
          class="order-first flex space-x-2 text-sm font-semibold"
        >
          <a
            class="text-slate-500 hover:text-slate-600"
            href="/components#product-marketing"
          >
            Marketing
          </a>
          <div aria-hidden="true" class="select-none text-slate-400">
            /
          </div>
          <a
            class="text-slate-500 hover:text-slate-600"
            href="/components#product-marketing-sections"
          >
            Page Sections
          </a>
        </nav>
      </div>
      <div>
        <section id="component-b9bcab4538776a17fff93d18f82a8272">
          <div class="grid grid-cols-[1fr,auto] items-center">
            <div class="flex min-w-0">
              <h2 class="truncate text-base font-medium leading-7 text-slate-900">
                <BlockSection title={title} description = {description} />
              </h2>
              {/* <p class="ml-3 hidden whitespace-nowrap rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-semibold leading-6 text-slate-700 lg:block">
                Requires JS
              </p> */}
            </div>
            <div class="ml-6  flex items-center">
              <div
                class="flex space-x-1 rounded-lg bg-slate-100 p-0.5 "
                role="tablist"
                aria-orientation="horizontal"
              >
                <button
                  class={`flex items-center rounded-md py-[0.4375rem]   pl-2 pr-2 text-sm font-semibold lg:pr-3 ${
                    selectBtn === "preview" ? `bg-white` : ""
                  }  shadow`}
                  id="headlessui-tabs-tab-21"
                  role="tab"
                  type="button"
                  aria-selected="true"
                  tabindex="0"
                  onClick={() => handleSelectBtn("preview")}
                  data-headlessui-state="selected"
                  aria-controls="headlessui-tabs-panel-23"
                >
                  <svg
                    class="h-5 w-5 flex-none stroke-sky-500"
                    fill="none"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.25 10c0 1-1.75 6.25-7.25 6.25S2.75 11 2.75 10 4.5 3.75 10 3.75 17.25 9 17.25 10Z"></path>
                    <circle cx="10" cy="10" r="2.25"></circle>
                  </svg>
                  <span class="sr-only lg:not-sr-only lg:ml-2 text-slate-900">
                    Preview
                  </span>
                </button>
                <button
                  class={`flex items-center rounded-md py-[0.4375rem] transition ease-in-out delay-300  pl-2 pr-2 text-sm font-semibold lg:pr-3 ${
                    selectBtn === "code" ? `bg-white` : ""
                  }  shadow`}
                  id="headlessui-tabs-tab-22"
                  role="tab"
                  type="button"
                  onClick={() => handleSelectBtn("code")}
                  aria-selected="false"
                  tabindex="-1"
                  data-headlessui-state=""
                  aria-controls="headlessui-tabs-panel-24"
                >
                  <svg
                    class="h-5 w-5 flex-none stroke-slate-600"
                    fill="none"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="m13.75 6.75 3.5 3.25-3.5 3.25M6.25 13.25 2.75 10l3.5-3.25"></path>
                  </svg>
                  <span class="sr-only lg:not-sr-only lg:ml-2 text-slate-600">
                    Code
                  </span>
                </button>
              </div>
              <div class="ml-6 mr-3 hidden h-5 w-px bg-slate-900/10 sm:block"></div>
              <div class="relative hidden sm:block">
                <select
                  onChange={(val, option) => handleSelectLang(val, option)}
                >
                  <option value="typeScript">TypeScript</option>
                  <option value="html">HTML</option>
                </select>
              </div>

              <button
                type="button"
                className={classNames({
                  ["relative ml-2 hidden h-9 w-9 items-center justify-center sm:flex  "]: true,
                  ["copyBtn"]: CopyBtnFlag,
                })}
                onClick={copyToClipboard}
              >
                {/* relative ml-2 hidden h-9 w-9 items-center justify-center sm:flex  border */}
                <svg
                  class="h-8 w-8 stroke-slate-400 transition group-hover:rotate-[-360deg] group-hover:stroke-green-400"
                  fill="none"
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M12.9975 10.7499L11.7475 10.7499C10.6429 10.7499 9.74747 11.6453 9.74747 12.7499L9.74747 21.2499C9.74747 22.3544 10.6429 23.2499 11.7475 23.2499L20.2475 23.2499C21.352 23.2499 22.2475 22.3544 22.2475 21.2499L22.2475 12.7499C22.2475 11.6453 21.352 10.7499 20.2475 10.7499L18.9975 10.7499"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                  <path
                    d="M17.9975 12.2499L13.9975 12.2499C13.4452 12.2499 12.9975 11.8022 12.9975 11.2499L12.9975 9.74988C12.9975 9.19759 13.4452 8.74988 13.9975 8.74988L17.9975 8.74988C18.5498 8.74988 18.9975 9.19759 18.9975 9.74988L18.9975 11.2499C18.9975 11.8022 18.5498 12.2499 17.9975 12.2499Z"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                  <path
                    d="M13.7475 16.2499L18.2475 16.2499"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                  <path
                    d="M13.7475 19.2499L18.2475 19.2499"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                  <g class="opacity-0">
                    <path
                      d="M15.9975 5.99988L15.9975 3.99988"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                    <path
                      d="M19.9975 5.99988L20.9975 4.99988"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                    <path
                      d="M11.9975 5.99988L10.9975 4.99988"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </g>
                </svg>
              </button>
            </div>
            <div class="col-span-2 row-start-2 min-w-0 relative overflow-hidden rounded-3xl mt-8 border">
              {selectBtn === "preview" ? (
                <>
                  <Component />
                </>
              ) : (
                <SyntaxHighlighter language="jsx" style={darcula}>
                  {Code}
                </SyntaxHighlighter>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PreviewCodeSection;
