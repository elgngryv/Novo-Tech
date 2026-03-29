import React from 'react';

function App() {
  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-[100] bg-bg/85 backdrop-blur-[14px] border-b border-border px-[5%] flex items-center justify-between h-[68px]">
        <div className="font-head font-extrabold text-[1.5rem] tracking-tight text-white">
          Nov<span className="text-accent">Tech</span> MMC
        </div>
        <nav>
          <ul className="flex gap-8 max-sm:gap-4 max-sm:text-sm">
            <li>
              <a href="#home" className="font-head text-[0.9rem] font-semibold tracking-wider uppercase text-muted relative transition-colors duration-250 hover:text-accent after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full max-sm:text-[0.8rem]">Ana Səhifə</a>
            </li>
            <li>
              <a href="#about" className="font-head text-[0.9rem] font-semibold tracking-wider uppercase text-muted relative transition-colors duration-250 hover:text-accent after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full max-sm:text-[0.8rem]">Haqqımızda</a>
            </li>
            <li>
              <a href="#contact" className="font-head text-[0.9rem] font-semibold tracking-wider uppercase text-muted relative transition-colors duration-250 hover:text-accent after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-accent after:transition-all after:duration-300 hover:after:w-full max-sm:text-[0.8rem]">Əlaqə</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <div className="px-[5%] pt-[100px] pb-[80px] relative overflow-hidden group" id="home">
        <div className="absolute -top-[120px] -right-[80px] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,212,170,0.08)_0%,transparent_70%)] pointer-events-none"></div>
        <div className="inline-block text-[0.75rem] font-head font-bold tracking-[0.15em] uppercase text-accent border border-accent/30 px-[14px] py-[4px] rounded-full mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          🚀 Texnologiya & İnnovasiya
        </div>
        <h1 className="font-head text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.15] tracking-[-1.5px] text-white max-w-[760px] mb-5 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Azərbaycanın <em className="not-italic text-accent">Rəqəmsal</em> Gələcəyini Biz Qururuq
        </h1>
        <p className="text-muted text-[1.1rem] max-w-[520px] mb-9 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          NovTech MMC – müasir IT həlləri, proqram təminatı inkişafı və rəqəmsal çevrilmə sahəsində etibarlı tərəfdaşınız.
        </p>
        <a href="#about" className="inline-flex items-center gap-2 px-7 py-[13px] bg-accent text-[#0b0f1a] font-head font-bold text-[0.9rem] rounded-lg text-decoration-none transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_8px_24px_rgba(0,212,170,0.35)] animate-fade-up" style={{ animationDelay: '0.4s' }}>
          Daha Ətraflı →
        </a>
      </div>

      <div className="h-[1px] bg-gradient-to-r from-transparent via-border to-transparent mx-[5%]"></div>

      {/* ABOUT SECTION */}
      <section id="about" className="px-[5%] py-[80px]">
        <h2 className="font-head text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.5px] text-white mb-2">Şirkət Haqqında</h2>
        <p className="text-muted mb-10 max-w-[520px]">2015-ci ildən fəaliyyət göstərən NovTech MMC, 9 il ərzində 200+ layihə həyata keçirmişdir.</p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4 mb-[60px]">
          {[
            { num: "200+", label: "Tamamlanan Layihə" },
            { num: "85", label: "Mütəxəssis İşçi" },
            { num: "9", label: "İl Təcrübə" },
            { num: "40+", label: "Aktiv Müştəri" },
          ].map((stat, idx) => (
            <div key={idx} className="bg-surface border border-border rounded-xl p-6 text-center transition-colors duration-250 hover:border-accent">
              <span className="font-head text-[2rem] font-extrabold text-accent block">{stat.num}</span>
              <span className="text-[0.82rem] text-muted uppercase tracking-[0.07em]">{stat.label}</span>
            </div>
          ))}
        </div>

        <h3 className="font-head text-[1rem] font-bold tracking-[0.03em] text-white mb-6">Xidmətlərimiz</h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          {[
            { icon: "💻", title: "Proqram Təminatı", text: "Fərdi iş tətbiqləri və müəssisə sistemlərinin hazırlanması." },
            { icon: "☁️", title: "Bulud Həlləri", text: "AWS, Azure və GCP üzərində infrastruktur qurulması." },
            { icon: "🔒", title: "Kibertəhlükəsizlik", text: "Şirkət sistemlərinin qorunması və audit xidmətləri." },
            { icon: "📊", title: "Data Analitika", text: "Böyük həcmli məlumatların analizi və hesabatlanması." },
          ].map((service, idx) => (
            <div key={idx} className="bg-surface border border-border rounded-xl p-6 transition-all duration-250 hover:-translate-y-1 hover:border-accent2">
              <div className="text-[1.8rem] mb-3">{service.icon}</div>
              <h3 className="font-head text-[1rem] font-bold tracking-[0.03em] text-white mb-[6px]">{service.title}</h3>
              <p className="text-muted text-[0.9rem]">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-[1px] bg-gradient-to-r from-transparent via-border to-transparent mx-[5%]"></div>

      {/* TABLE SECTION */}
      <section className="bg-surface px-[5%] py-[80px]" id="contact">
        <h2 className="font-head text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.5px] text-white mb-2">İşçilər Siyahısı</h2>
        <p className="text-muted mb-10 max-w-[520px]">NovTech MMC-nin əsas komanda üzvləri aşağıda sıralanmışdır.</p>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full border-collapse border-2 border-border text-[0.93rem]">
            <thead className="bg-gradient-to-br from-[#0f1e35] to-[#0d1b2e]">
              <tr>
                {["Ad", "Soyad", "Vəzifə", "Email"].map(th => (
                  <th key={th} className="font-head font-bold text-[0.78rem] tracking-[0.1em] uppercase text-accent p-4 text-left border-b-2 border-accent">
                    {th}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Kənan", surname: "Məmmədov", role: "Baş Direktor", email: "k.mammadov@novtech.az", badge: "green" },
                { name: "Aytən", surname: "Hüseynova", role: "Baş Mühəndis", email: "a.huseynova@novtech.az", badge: "blue" },
                { name: "Rauf", surname: "Əliyev", role: "Layihə Meneceri", email: "r.aliyev@novtech.az", badge: "blue" },
                { name: "Nigar", surname: "Quliyeva", role: "UI/UX Dizayner", email: "n.quliyeva@novtech.az", badge: "green" },
                { name: "Tural", surname: "İsmayılov", role: "Backend Developer", email: "t.ismayilov@novtech.az", badge: "blue" },
                { name: "Sevinc", surname: "Babayeva", role: "HR Mütəxəssisi", email: "s.babayeva@novtech.az", badge: "green" },
              ].map((emp, idx) => (
                <tr key={idx} className="border-b border-border transition-colors duration-200 hover:bg-[rgba(0,212,170,0.05)] last:border-b-0">
                  <td className="p-[14px_20px] text-text border border-border">{emp.name}</td>
                  <td className="p-[14px_20px] text-text border border-border">{emp.surname}</td>
                  <td className="p-[14px_20px] text-text border border-border">
                    <span className={`inline-block px-[10px] py-[3px] rounded-full text-[0.75rem] font-semibold border ${emp.badge === 'green' ? 'bg-[rgba(0,212,170,0.12)] text-accent border-[rgba(0,212,170,0.25)]' : 'bg-[rgba(59,130,246,0.12)] text-[#60a5fa] border-[rgba(59,130,246,0.25)]'}`}>
                      {emp.role}
                    </span>
                  </td>
                  <td className="p-[14px_20px] text-text border border-border">
                    <a href={`mailto:${emp.email}`} className="text-accent2 no-underline hover:underline">{emp.email}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#080c15] border-t border-border px-[5%] py-10 flex flex-wrap items-center justify-between gap-4">
        <div className="font-head text-[1.2rem] font-extrabold text-white">
          Nov<span className="text-accent">Tech</span> MMC
        </div>
        <p className="text-muted text-[0.85rem]">
          &copy; 2025 <strong className="text-white">NovTech MMC</strong>. Bütün hüquqlar qorunur. Müəllif: <strong className="text-white">NovTech Texnologiya Komandası</strong>
        </p>
      </footer>
    </>
  );
}

export default App;
