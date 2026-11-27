import React from 'react'

const Experience = () => {
    return (
        <div id='experience' className='min-h-screen w-full flex flex-col gap-20 p-10 md:p-16 xl:p-32'>
            <h1 className='text-center text-5xl font-light'>Experience</h1>

            <div className="flex flex-wrap gap-0 md:flex-nowrap md:gap-10">

                <div className="flex1">

                    {/* Somnia */}
                    <div className="relative space-y-1 border-l-2 p-8 text-left">
                        <h3 className='text-xl font-semibold md:text-2xl'>Somnia</h3>
                        <p className='font-light text-lg text-gray-600'>Software Engineer</p>
                        <ul className='text-sm text-gray-600 list-disc pl-5'>
                            <li>Sole owner of Market Maker (MM) infrastructure/reliability/DevOps, Yield Distribution, DEX observability</li>
                            <li>Re-architected MM infrastructure into a multithreaded trading-engine VM with live config (<strong>Ansible</strong>) for real-time parameter updates without redeployments, shared price feed across strategies to eliminate duplicate computation</li>
                            <li>Migrated MM from <strong>GCP</strong> to <strong>AWS</strong> & codified in <strong>Terraform</strong>, with 99.9% service availability</li>
                            <li>Set up alerting & on-call system (<strong>Grafana</strong>, <strong>Rootly</strong>), cutting average incident response time from 10 hrs to 10 min</li>
                            <li>Migrated data pipeline from <strong>BigQuery</strong> to <strong>ClickHouse Cloud</strong>: ~90% lower query latency, ~$1.5k/month saved</li>
                            <li>Set up DEX database writer (<strong>Go</strong>) handling 5,000 TPS across <strong>Cloud SQL</strong>, <strong>QuestDB</strong>, <strong>Redis</strong>; optimised p95 latency from 1,000ms to 3ms (warm start)</li>
                            <li>Built automated yield distribution & fund-splitter service (Cloud Run) that splits yield across markets and pays market makers on-chain daily, ingesting ~860k blocks/day with zero-downtime batching</li>
                            <li>Fixed phantom-liquidity bug in order-book smart contracts (<strong>Solidity</strong>) by adding a resting-event mechanism</li>
                            <li>Developed DEX observability suite: real-time dashboards used by leadership, backed by a BFF bridging <strong>Vercel</strong> to private GCP VPCs with multi-tier caching for low-latency <strong>React</strong> clients</li>
                            <li>Built <strong>GitHub Actions</strong> CI/CD for Docker image promotion & deploys; added bot workflows & AI code-review agents</li>
                        </ul>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-[#91be9f]'></span>
                    </div>

                    {/* Primas */}
                    <div className="relative space-y-1 border-l-2 p-8 text-left">
                        <h3 className='text-xl font-semibold md:text-2xl'>Primas Asset Management</h3>
                        <p className='font-light text-lg text-gray-600'>Fixed Income Intern</p>
                        <ul className='text-sm text-gray-600 list-disc pl-5'>
                        <li>Developed interface for bond universe filtration through <strong>Bloomberg BQuant IDE</strong> (<strong>Jupyter Notebook</strong>): front-end using ipydatagrid & ipywidgets, over pandas dataframes</li>
                        <li>Improved efficiency for capturing price movement, filtering & sorting from Bloomberg & <strong>Python</strong> instead of VBA</li>
                        <li>Reduced time needed to generate report from hours to seconds, now allowing daily monitoring (previously weekly)</li>
                        <li>Designed 10Y Yield Prediction model, building upon Bloomberg's BECO model equation for improved accuracy</li>
                        </ul>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-[#91be9f]'></span>
                    </div>

                    {/* UBS */}
                    <div className="relative space-y-1 border-l-2 p-8 text-left">
                        <h3 className='text-xl font-semibold md:text-2xl'>UBS LPoA Portfolio Manager</h3>
                        <p className='font-light text-lg text-gray-600'>Quantitative Developer</p>
                        <ul className='text-sm text-gray-600 list-disc pl-5'>
                        <li>Created a quantitative model used for systematic trading of 40% equity allocation of US$117 million portfolio</li>
                        <li>Generated automated predictive signals for intraday algorithmic trading of equity index ETF, timing breakout inflexion points at the start of trendline</li>
                        <li>Statistical analysis of momentum indicators to find parameters with highest correlation to price movement</li>
                        <li>Programmed strategy into <strong>TradingView</strong> using <strong>PineScript</strong> to generate real-time weighted buy/sell signals</li>
                        <li>12-month record of +35% profit -2% drawdown for QQQ, +18% profit -3% drawdown for SPY, beating benchmarks</li>
                        </ul>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-[#91be9f]'></span>
                    </div>

                    {/* UM SLED */}
                    <div className="relative space-y-1 border-l-2 p-8 text-left">
                        <h3 className='text-xl font-semibold md:text-2xl'>University of Michigan, SLED Lab</h3>
                        <p className='font-light text-lg text-gray-600'>Undergraduate Researcher</p>
                        <ul className='text-sm text-gray-600 list-disc pl-5'>
                        <li>Supported lab research on <strong>reinforcement learning</strong> for multi-robot coordination, where two AI agents pursue a shared goal in a 2D grid (<strong>CommonGrid</strong>)</li>
                        <li>Helped test and debug the lab's machine learning code (<strong>Python</strong>) to improve communication between agents</li>
                        <li>Applied behavioural psychology research to suggest experiment designs and reward structures, and proposed follow-up directions on <strong>multimodal LLMs</strong></li>
                        </ul>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-[#91be9f]'></span>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Experience 