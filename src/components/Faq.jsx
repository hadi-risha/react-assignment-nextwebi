import React from 'react'
import DownArrow from '../icons/DownArrow';

const Faq = () => {
  return (
    <div className="py-32 px-20 bg-neutral-800 w-full min-h-screen text-white">
      <h1 className="text-3xl">Frequently Asked Questions</h1>
      <p className="mt-4">
        We offer a range of pricing plans to fit every budget and level of need.
        Whether you're a solo professional
      </p>

      {/* listed items */}
      <div className="mt-20 space-y-3 flex flex-col items-center">
        <div className="p-4 w-3/4 bg-neutral-900 rounded-lg flex justify-between">
          <p>
            Is it possible to enable incoming email in a SharePoint Online
            document library?
          </p>
          <DownArrow size={20} />
        </div>

        <div className="p-4 w-3/4 bg-neutral-900 rounded-lg flex justify-between">
          <p>
            Where can I get more details about your offshore development
            services?
          </p>
          <DownArrow size={20} />
        </div>

        <div className="p-4 w-3/4 bg-neutral-900 rounded-lg flex justify-between">
          <p>Can I change the developer?</p>
          <DownArrow size={20} />
        </div>

        <div className="p-4 w-3/4 bg-neutral-900 rounded-lg flex justify-between">
          <p>Will I get access directly to my resources?</p>
          <DownArrow size={20} />
        </div>

        <div className="p-4 w-3/4 bg-neutral-900 rounded-lg flex justify-between">
          <p>Where is your offshore development center located?</p>
          <DownArrow size={20} />
        </div>
      </div>
    </div>
  );
}

export default Faq
