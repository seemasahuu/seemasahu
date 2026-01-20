import React from 'react';
import {Github, Linkedin, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

function  Banner() {

  const skills = [
    ['React', 'TS', 'JS','NodeJs','Tailwind',"HTML", "CSS", "React Native",'Next JS',"Redux","NodeJs","AWS","Git","✨ Gen AI", "AI ChatBot"]
];

  return (
    <div className="  bg-zinc-900 text-white flex items-center justify-center md:mt-3 ">
       <div className="max-w-3xl w-full">
        {/* Skills and Contact Section */}
        <div className="grid md:grid-cols-2 gap-1 md:gap-10">
          {/* Skills Section */}
          <div className="bg-zinc-800/50 rounded-xl p-4 space-y-4 m-6 mt-0  mb-3 md:m-0 border border-gray-800">
            <h2 className="text-xl font-bold">Skills</h2>
            <div className="space-y-4">
              {skills.map((row, rowIndex) => (
                <div key={rowIndex} className="flex  flex-wrap gap-2">
                  {row.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-2 bg-zinc-800  rounded-lg text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-zinc-800/50 rounded-xl p-4 border border-gray-800 m-6  mt-0 mb-0 md:m-0">
            <h2 className="text-xl font-bold">Let's connect</h2>
            <div className="mt-2">
              {/* Social Links */}
              <div className="flex gap-4 mt-4">
                <a href="https://github.com/seemasahuu" className="p-2 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors">
                  <Github size={16} />
                </a>
                <a href="https://www.linkedin.com/in/seema-sahu-8ab48a247/" className="p-2 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors">
                  <Linkedin size={16} />
                </a>
             
                <a href="https://www.instagram.com/seema.3177?igsh=dzhkY2pxMnc2dTRu" className="p-2 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors">
                  <Instagram size={16} />
                </a>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mt-1 ml-2">
                <div className="space-y-1">
                  <h3 className="text-sm ">Email</h3>
                  <a href="mailto:seemakumariteli1910@gmail.com" className="text-zinc-300 hover:text-white text-sm flex items-center gap-2">
                    <Mail size={16} />
                    seemakumariteli1910@gmail.com
                  </a>
                </div>
                <div className="space-y-1 ">
                  <h3 className="text-sm">Address</h3>
                  <p className="text-zinc-300 text-sm flex items-center gap-2">
                    <MapPin size={16} />
                    Jaipur,India
                  </p>
                </div>

                <div className="space-y-1 ">
                  <h3 className="text-sm">Mobile</h3>
                  <p className="text-zinc-300 text-sm flex items-center gap-2">
                    <Phone  size={16} />
                  9828554878
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default  Banner;