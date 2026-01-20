import React from "react";
import { Button } from "antd"; // Import the Button component from Ant Design
import { DownloadOutlined } from "@ant-design/icons"; // Import the DownloadOutlined icon

function Header() {
  return (
    <div className="  bg-zinc-900 text-white flex items-center justify-center p-4">
      <div className="max-w-3xl w-full m-3 md:m-0">
        <div className="space-y-3 ">
          {/* Name Section */}
          <div>
            <h1 className="text-4xl md:text-4xl font-bold text-left md:text-left">
              seema sahu
            </h1>

            <p className="text-sm  text-zinc-300">
              Turning ideas into reality, one line of code at a time.
            </p>

            {/* <p className='text-lg md:text-lg text-zinc-300'>
            Brings ideas to life with code! ✨
            </p> */}
          </div>

          {/* Description Section */}
          <div className="text-sm  text-zinc-300 space-y-2">
            <p>
              A passionate developer with{" "}
              <span className="text-white font-semibold">2 years</span> of experience building
              modern web applications. I love creating{" "}
              <span className="text-white font-semibold">clean, functional</span> solutions that
              make a difference.
            </p>
            <p>
              From concept to deployment, I bring{" "}
              <span className="text-white font-semibold">creative ideas</span> to life through code.
              Always learning, always building, always improving.
            </p>
            {/* <p>
    Right now, I’m working on something truly special — an 
    <span className="text-white font-semibold"> AI-powered spiritual guide</span> that helps people find answers, clarity, and connection through 
    <span className="text-white font-semibold"> ancient wisdom </span> and 
    <span className="text-white font-semibold">modern tech</span>.
  </p> */}
          </div>
        </div>
        {/* Buttons Section */}
        <div className="btnContainer flex gap-2 mt-6 ">
          <Button
            onClick={() => window.open("https://wa.me/919828554878", "_blank")}
            shape="round"
            type="primary"
            style={{
              backgroundColor: "white",
              color: "black",
            }}
            size="large"
          >
            Hire Me
          </Button>

          <Button
            className="secBtn"
            style={{
              backgroundColor: "transparent",
              borderColor: "#ABACAD",
              color: "rgba(211, 211, 211, 0.774)",
            }}
            shape="round"
            size="large"
          >
            <a
              rel="noreferrer"
              href="https://drive.google.com/file/d/1em3GuOhCiDg9aXayEyP7CkwPS3sSdHJU/view"
              target="_blank"
            >
              Download CV <DownloadOutlined />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Header;
