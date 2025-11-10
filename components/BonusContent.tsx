import React, { useState, useEffect, useMemo } from 'react';
import type { ContentTab, ChecklistItem, TemplateItem } from '../types';
import { GoogleGenAI } from "@google/genai";

interface BonusContentProps {
  content: ContentTab[];
}

const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25V3.888c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.1.4-.27.662-.477.352-.274.765-.64 1.228-1.093l.083-.08a12.25 12.25 0 001.92-2.15c.8-1.114 1.4-2.392 1.4-3.831C16 5.864 13.582 3 10 3S4 5.864 4 9.5c0 1.44.6 2.717 1.4 3.832.653.905 1.336 1.808 1.92 2.15l.083.08c.463.453.876.82 1.228 1.093.262.207.476.377.662.477.09.052.18.1.28.14l.018.008.006.003zM10 11.25a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5z" clipRule="evenodd" />
  </svg>
);


const LocalBusinessFinder: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{ latitude: number, longitude: number} | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (err) => {
        console.warn(`Could not get location: ${err.message}`);
      }
    );
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Find local businesses for: ${query}. List their name and a link to them on Google Maps.`,
        config: {
          tools: [{googleMaps: {}}],
          toolConfig: location ? {
            retrievalConfig: {
              latLng: {
                latitude: location.latitude,
                longitude: location.longitude
              }
            }
          } : undefined
        },
      });
      
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (groundingChunks && groundingChunks.length > 0) {
         const mapResults = groundingChunks
          .filter((chunk: any) => chunk.maps)
          .map((chunk: any) => ({
            title: chunk.maps.title,
            uri: chunk.maps.uri,
          }));
        setResults(mapResults);
      } else {
        setError("No businesses found. Try a different search term, like 'plumbers in san francisco'.");
      }

    } catch (err) {
      console.error(err);
      setError("An error occurred while searching. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
        <p className="text-slate-400 mb-4">Enter a business type and location (e.g., "roofers in dallas") to instantly find prospects.</p>
        <form onSubmit={handleSearch} className="flex items-center gap-2 mb-6">
            <div className="relative flex-grow">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g., med spas in phoenix"
                    className="w-full bg-slate-700/50 border-2 border-slate-600 rounded-md py-2.5 pl-4 pr-10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
                 <SearchIcon className="w-5 h-5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="bg-orange-500 text-white font-bold py-2.5 px-6 rounded-md hover:bg-orange-600 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center shrink-0"
            >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Find'}
            </button>
        </form>

        {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-md">{error}</p>}

        {results.length > 0 && (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                {results.map((result, index) => (
                    <a
                      href={result.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      key={index}
                      className="flex items-center justify-between p-3 bg-slate-800/70 rounded-md hover:bg-slate-700/70 transition-colors group"
                    >
                      <span className="font-medium text-slate-200">{result.title}</span>
                      <MapPinIcon className="w-5 h-5 text-slate-500 group-hover:text-orange-400 transition-colors" />
                    </a>
                ))}
            </div>
        )}
    </div>
  );
};

const EmailPermutator: React.FC = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [domain, setDomain] = useState('');
    const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

    const handleCopy = (email: string) => {
        navigator.clipboard.writeText(email);
        setCopiedEmail(email);
    };
    
    useEffect(() => {
        if (copiedEmail !== null) {
            const timer = setTimeout(() => setCopiedEmail(null), 2000);
            return () => clearTimeout(timer);
        }
    }, [copiedEmail]);

    const generatedEmails = useMemo(() => {
        if (!firstName.trim() || !domain.trim()) return [];
        const fn = firstName.toLowerCase();
        const ln = lastName.toLowerCase();
        const fi = fn.charAt(0);
        const li = ln.charAt(0);

        const patterns = [
            `${fn}@${domain}`,
            ...(ln ? [`${fn}.${ln}@${domain}`] : []),
            ...(ln ? [`${fi}${ln}@${domain}`] : []),
            ...(ln ? [`${fn}${li}@${domain}`] : []),
            ...(ln ? [`${ln}@${domain}`] : []),
        ];
        return [...new Set(patterns)].filter(email => email.includes('@')); // Filter and remove duplicates
    }, [firstName, lastName, domain]);

    const inputClass = "w-full bg-slate-700/50 border-2 border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500";

    return (
        <div>
            <p className="text-slate-400 mb-4">Enter a prospect's details to generate common email patterns. This helps you guess their email when you can't find it directly.</p>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First Name" className={inputClass} />
                <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last Name (optional)" className={inputClass} />
                <input type="text" value={domain} onChange={e => setDomain(e.target.value)} placeholder="domain.com" className={inputClass} />
            </div>

            {generatedEmails.length > 0 && (
                <div className="space-y-3">
                    <h4 className="font-bold text-slate-200">Suggested Emails:</h4>
                    {generatedEmails.map(email => {
                        const isCopied = copiedEmail === email;
                        return (
                            <div key={email} className="flex items-center justify-between p-3 bg-slate-800/70 rounded-md">
                                <span className="font-mono text-orange-300">{email}</span>
                                <button
                                    onClick={() => handleCopy(email)}
                                    className={`flex items-center space-x-2 px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${
                                        isCopied 
                                        ? 'bg-green-500 text-white' 
                                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
                                    }`}
                                >
                                    {isCopied ? <CheckIcon className="w-4 h-4" /> : <ClipboardIcon className="w-4 h-4" />}
                                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                                </button>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    );
};


const Checklist: React.FC<{ items: ChecklistItem[] }> = ({ items }) => {
  const [checkedState, setCheckedState] = useState<boolean[]>(
    new Array(items.length).fill(false)
  );

  const handleCheckboxChange = (position: number) => {
    const updatedCheckedState = checkedState.map((item, index) =>
      index === position ? !item : item
    );
    setCheckedState(updatedCheckedState);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isHeading = item.subtext;
        if (isHeading) {
            return (
                <div key={index} className="pt-4 first:pt-0">
                    <h4 className="text-lg font-bold text-orange-400">{item.text}</h4>
                    <p className="text-sm text-slate-400">{item.subtext}</p>
                </div>
            )
        }
        return (
          <div key={index} className="flex items-start space-x-3">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                id={`checklist-${index}`}
                className="appearance-none h-6 w-6 border-2 border-slate-600 rounded-md bg-slate-700/50 checked:bg-orange-500 checked:border-orange-500 transition-all duration-200 cursor-pointer"
                checked={checkedState[index]}
                onChange={() => handleCheckboxChange(index)}
              />
              {checkedState[index] && (
                 <CheckIcon className="w-4 h-4 text-slate-900 absolute left-1 top-1 pointer-events-none" />
              )}
            </div>
            <label 
              htmlFor={`checklist-${index}`}
              className={`text-slate-300 cursor-pointer transition-colors duration-200 ${checkedState[index] ? 'line-through text-slate-500' : ''}`}
            >
              {item.text}
            </label>
          </div>
        );
      })}
    </div>
  );
};

const formatTemplateBody = (body: string) => {
    const parts = body.split(/(\[[^\]]+\])/g); // Split by content in [brackets]
    return (
      <>
        {parts.map((part, i) =>
          part.startsWith('[') && part.endsWith(']') ? (
            <span key={i} className="bg-amber-900/60 text-amber-300 rounded px-1.5 py-0.5 font-medium">
              {part.slice(1,-1)}
            </span>
          ) : (
            part
          )
        )}
      </>
    );
  };

const Templates: React.FC<{ items: TemplateItem[] }> = ({ items }) => {
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const handleCopy = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
    };
    
    useEffect(() => {
        if (copiedIndex !== null) {
            const timer = setTimeout(() => setCopiedIndex(null), 2000);
            return () => clearTimeout(timer);
        }
    }, [copiedIndex]);

    return (
        <div className="space-y-6">
            {items.map((item, index) => {
                const fullTextToCopy = item.subject ? `Subject: ${item.subject}\n\n${item.body}` : item.body;
                const isCopied = copiedIndex === index;
                return (
                    <div key={index} className="bg-slate-900/50 border border-slate-700 rounded-lg">
                        <div className="flex justify-between items-center p-3 sm:p-4 border-b border-slate-700">
                           <h4 className="font-bold text-slate-100">{item.title}</h4>
                            <button 
                                onClick={() => handleCopy(fullTextToCopy, index)}
                                className={`flex items-center space-x-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
                                    isCopied 
                                    ? 'bg-green-500 text-white' 
                                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
                                }`}
                            >
                                {isCopied ? <CheckIcon className="w-4 h-4" /> : <ClipboardIcon className="w-4 h-4" />}
                                <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                            </button>
                        </div>
                        <div className="p-3 sm:p-4">
                            {item.subject && (
                                <p className="text-sm text-slate-400 mb-3"><span className="font-semibold text-slate-300">Subject:</span> {item.subject}</p>
                            )}
                           <p className="text-slate-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">{formatTemplateBody(item.body)}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

const renderTool = (toolName: string | undefined) => {
    switch (toolName) {
      case 'LocalBusinessFinder':
        return <LocalBusinessFinder />;
      default:
        return <p>Tool not found.</p>;
    }
  };

const BonusContent: React.FC<BonusContentProps> = ({ content }) => {
  const [activeTab, setActiveTab] = useState(0);

  const renderContent = () => {
    const activeContent = content[activeTab];
    switch (activeContent.type) {
      case 'checklist':
        return <Checklist items={activeContent.items as ChecklistItem[]} />;
      case 'template':
        return <Templates items={activeContent.items as TemplateItem[]} />;
      case 'tool':
        return renderTool(activeContent.toolName);
      case 'contact_tool':
        return <EmailPermutator />;
      default:
        return <p>Content not available.</p>;
    }
  };

  return (
    <div className="py-4">
      <div className="border-b border-slate-700 mb-6">
        <nav className="-mb-px flex space-x-4 sm:space-x-6" aria-label="Tabs">
          {content.map((tab, index) => (
            <button
              key={tab.title}
              onClick={() => setActiveTab(index)}
              className={`${
                activeTab === index
                  ? 'border-orange-400 text-orange-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-500'
              } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm sm:text-base transition-colors duration-200`}
              aria-current={activeTab === index ? 'page' : undefined}
            >
              {tab.title}
            </button>
          ))}
        </nav>
      </div>
      <div>
        {renderContent()}
      </div>
    </div>
  );
};

export default BonusContent;
