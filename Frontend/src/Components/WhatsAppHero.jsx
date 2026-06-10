import React from "react";

const WhatsAppHero = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 py-24 lg:py-32 relative overflow-hidden">
      {/* Enhanced decorative elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-teal-300/15 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-200/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
        
        {/* Left Text Section */}
        <div className="flex-1 text-center lg:text-left space-y-8">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-emerald-200 px-5 py-2.5 rounded-full shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-700 text-sm font-medium">
              Instant Healthcare Connection
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
            Connect via<br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              WhatsApp
            </span>
          </h1>
          
          <p className="text-slate-600 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Scan the QR code to instantly access our healthcare services. Get real-time updates, book appointments, and connect with medical professionals—all through WhatsApp.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <div className="group flex items-center gap-3 bg-white rounded-xl px-5 py-3 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="text-slate-900 font-semibold text-sm">24/7 Available</div>
                <div className="text-slate-500 text-xs">Always ready to help</div>
              </div>
            </div>
            
            <div className="group flex items-center gap-3 bg-white rounded-xl px-5 py-3 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-left">
                <div className="text-slate-900 font-semibold text-sm">End-to-End Encrypted</div>
                <div className="text-slate-500 text-xs">Your privacy matters</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right QR Code Section */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="relative group">
            {/* Enhanced glow effect */}
            <div className="absolute -inset-6 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-3xl blur-2xl opacity-30 group-hover:opacity-40 transition-opacity duration-500"></div>
            
            {/* QR Code Card */}
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-slate-200/50 backdrop-blur-sm">
              {/* WhatsApp Logo Header */}
              <div className="flex items-center justify-center gap-3 mb-6 pb-6 border-b border-slate-100">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-slate-900 font-bold text-lg">WhatsApp</div>
                  <div className="text-slate-500 text-xs">Healthcare Connect</div>
                </div>
              </div>
              
              {/* QR Code */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 mb-6 w-80 h-80 flex items-center justify-center border border-slate-200 shadow-inner">
                <img
                  src="/whatsapp qr .jpg"
                  alt="WhatsApp QR Code"
                  className="w-full h-full object-contain rounded-xl"
                  onError={(e) => {
                    e.target.outerHTML = `
                      <div class="w-full h-full flex items-center justify-center bg-white rounded-xl border-2 border-dashed border-slate-300">
                        <div class="text-center p-6">
                          <svg class="w-56 h-56 mx-auto text-slate-800" fill="currentColor" viewBox="0 0 100 100">
                            <rect x="0" y="0" width="25" height="25" />
                            <rect x="30" y="0" width="5" height="5" />
                            <rect x="40" y="0" width="5" height="5" />
                            <rect x="50" y="0" width="5" height="5" />
                            <rect x="75" y="0" width="25" height="25" />
                            <rect x="5" y="5" width="15" height="15" fill="white"/>
                            <rect x="80" y="5" width="15" height="15" fill="white"/>
                            <rect x="10" y="10" width="5" height="5" />
                            <rect x="85" y="10" width="5" height="5" />
                            <rect x="0" y="30" width="5" height="5" />
                            <rect x="30" y="35" width="40" height="5" />
                            <rect x="35" y="45" width="30" height="5" />
                            <rect x="0" y="75" width="25" height="25" />
                            <rect x="5" y="80" width="15" height="15" fill="white"/>
                            <rect x="10" y="85" width="5" height="5" />
                            <rect x="40" y="80" width="5" height="5" />
                            <rect x="50" y="75" width="5" height="5" />
                            <rect x="75" y="85" width="10" height="10" />
                          </svg>
                        </div>
                      </div>
                    `;
                  }}
                />
              </div>
              
              {/* Instructions */}
              <div className="text-center space-y-3">
                <h3 className="text-slate-900 font-bold text-xl">
                  Scan to Connect
                </h3>
                <div className="flex items-center justify-center gap-2 text-slate-600 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span>Open WhatsApp camera and scan</span>
                </div>
                
                {/* Step indicators */}
                <div className="flex items-center justify-center gap-3 pt-4">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">1</div>
                    <span className="text-xs text-slate-500">Open App</span>
                  </div>
                  <div className="w-8 h-0.5 bg-slate-200"></div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">2</div>
                    <span className="text-xs text-slate-500">Scan Code</span>
                  </div>
                  <div className="w-8 h-0.5 bg-slate-200"></div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">3</div>
                    <span className="text-xs text-slate-500">Connect</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
      
      {/* Bottom Help Section */}
      <div className="max-w-5xl mx-auto mt-20 px-4 sm:px-6 lg:px-8">
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-slate-200/50">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-5 text-left flex-1">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-4 shadow-sm border border-teal-100">
                <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg mb-1">Need Assistance?</h4>
                <p className="text-slate-600 text-sm leading-relaxed max-w-md">
                  Having trouble scanning? Our support team is available 24/7 to help you get connected via WhatsApp.
                </p>
              </div>
            </div>
          <a
  href="http://wa.me/+14155238886?text=join%20example-model"
  target="_blank"
  rel="noopener noreferrer"
  className="group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 
  text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl 
  hover:scale-105 flex items-center gap-2"
>
  <span>Contact Support</span>
  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
</a>

          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppHero;