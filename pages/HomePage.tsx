
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MOCK_RESOURCES } from '../constants';

export const HomePage: React.FC = () => {
  return (
    <div className="hero-grid">
      <section className="relative pt-20 pb-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-600/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            New resources weekly
          </div>
          <h1 className="text-white text-5xl sm:text-7xl font-extrabold leading-[1.1] tracking-tight mb-8 font-display">
            O seu portal de<br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-purple-400">conteúdo dev</span>
          </h1>
          <p className="text-slate-400 text-lg sm:text-xl font-medium leading-relaxed mb-12 max-w-2xl mx-auto">
            Discover curated tools, deep-dive tutorials, and the latest frameworks to accelerate your development workflow.
          </p>
          <div className="w-full max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl blur opacity-25 group-focus-within:opacity-40 transition duration-500"></div>
              <div className="relative flex items-center bg-surface-card rounded-2xl border border-surface-border overflow-hidden p-2">
                <Icon name="search" className="text-slate-500 ml-4" />
                <input 
                  className="w-full bg-transparent border-none focus:ring-0 text-white placeholder:text-slate-500 py-4 px-4 text-base font-medium" 
                  placeholder="Search for React, Node, DevOps, Architecture..." 
                  type="text"
                />
                <button className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-10 rounded-xl transition-all shadow-md">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-white text-3xl font-bold tracking-tight mb-2 font-display">Resource Categories</h2>
            <p className="text-slate-500">Explore our vast collection of developer resources.</p>
          </div>
          <Link to="/resources" className="group text-brand-400 text-sm font-bold flex items-center gap-2 hover:text-brand-300 transition-colors">
            View All Categories 
            <Icon name="arrow_forward" className="text-base group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: 'fe', name: 'Frontend', icon: 'web', desc: 'Master UI libraries: React, Vue, Svelte.', tags: ['REACT', 'NEXT.JS'] },
            { id: 'be', name: 'Backend', icon: 'database', desc: 'Scalable architectures with Node.js, Go, Python.', tags: ['GO', 'API'] },
            { id: 'do', name: 'Cloud & DevOps', icon: 'cloud', desc: 'Kubernetes, Terraform, AWS, and CI/CD.', tags: ['AWS', 'K8S'] },
            { id: 'sc', name: 'Security', icon: 'shield', desc: 'Protecting your stack: Auth, JWT, Encryption.', tags: ['OAUTH', 'SSL'] }
          ].map((cat) => (
            <div key={cat.id} className="card-glow group bg-surface-card border border-surface-border p-8 rounded-2xl hover:bg-surface-hover transition-all cursor-pointer">
              <div className="size-14 rounded-2xl bg-brand-500/10 flex items-center justify-center text-brand-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icon name={cat.icon} className="text-3xl" />
              </div>
              <h3 className="text-white text-xl font-bold mb-3 font-display">{cat.name}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{cat.desc}</p>
              <div className="flex flex-wrap gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                {cat.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold text-slate-500 bg-surface-dark px-2 py-1 rounded">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex items-center gap-3 mb-10">
          <h2 className="text-white text-3xl font-bold tracking-tight font-display">Trending This Week</h2>
          <div className="h-px flex-1 bg-surface-border"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {MOCK_RESOURCES.filter(r => r.type === 'Article' || r.type === 'Course').slice(0, 3).map((resource, idx) => (
            <article key={resource.id} className="group">
              <Link to={`/resource/${resource.id}`}>
                <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-6 shadow-2xl">
                  <img 
                    src={resource.thumbnail} 
                    alt={resource.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className={`px-3 py-1 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg ${
                      idx === 0 ? 'bg-brand-600' : idx === 1 ? 'bg-accent-green' : 'bg-accent-purple'
                    }`}>
                      {resource.category}
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-bold uppercase tracking-wider">
                    <span>MAY 12, 2024</span>
                    <span className="size-1 rounded-full bg-brand-500"></span>
                    <span>{resource.duration}</span>
                  </div>
                  <h3 className="text-white text-2xl font-bold group-hover:text-brand-400 transition-colors leading-snug font-display">
                    {resource.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                    {resource.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-brand-400 text-sm font-bold hover:gap-3 transition-all">
                    Read Story <Icon name="trending_flat" className="text-lg" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
