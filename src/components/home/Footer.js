import React from "react";
import { Button } from "antd";
import { GithubFilled, YoutubeFilled } from "@ant-design/icons";

 

export default function  Footer() {
  return (
    <section className="bg-zinc-900 text-white py-12 px-3 pt-0 ">
      <div className="max-w-3xl mx-auto">
  

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center   border border-gray-800 rounded-xl p-6 bg-zinc-800/50">
          {/* Left: Logo + Info */}
          <div className="flex gap-4" >
        
            <Button
             className="secBtn "
             style={{
               backgroundColor: 'white',
               borderColor: '#ABACAD',
               color: 'black',
             }}
             shape="round"
             size="large"
            >
              <a
                rel="noreferrer"
                href="https://github.com/seemasahuu?tab=repositories"
                target="_blank"
              >
                Visit Github <GithubFilled />
              </a>
            </Button>

            {/* <Button
              className="secBtn"
              style={{
                backgroundColor: 'transparent',
                borderColor: '#ABACAD',
                color: 'rgba(211, 211, 211, 0.774)',
              }}
              shape="round"
              size="large"
            >
              <a
                rel="noreferrer"
                href="https://www.youtube.com/channel/UC-zcylRGah3ijAibsr34PWw/videos"
                target="_blank"
              >
                Visit Youtube <YoutubeFilled />
              </a>
            </Button> */}
          </div>

          {/* Right: Dates */}
          <div className="mt-4 sm:mt-0">
          <h4>&#169; 2025 Designed By Seema Sahu</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
