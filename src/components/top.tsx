import { LocationE } from "./maps.tsx";
import M from "./maps.tsx";

const Top = () => {
  return (
    <main className="max-w-2xl mx-auto flex flex-col items-center bg-stone-50 h-full">
      <div className="flex items-center justify-between w-full bg-stone-300 px-2 py-1 mb-3">
        <img
          src="/subway.webp"
          alt="Ronni"
          width={48}
          className="rounded-full"
        />
        <h1 className="text-xl font-semibold">Subway in Zion with Annie</h1>
        <img src="/critr3.webp" alt="rope" width={48} />
      </div>

      <h2 className="font-semibold">To Resolve</h2>
      <ul className="list-disc list-inside my-4 px-2">
        <li>Need to select a Sunday morning meeting location</li>
        <li>Need to select who will drive to Subway (1 - CJ, 2 - TBD)</li>
      </ul>
      <table>
        <thead>
          <tr className="bg-stone-300 text-left">
            <th className="py-2 px-3">Activity</th>
            <th className="py-2 px-3">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr className="even:bg-stone-100 odd:bg-stone-200 text-left">
            <td className="py-1 px-2">
              <p>Saturday</p>
              <p>Drive</p>
              <p>3/28/26</p>
            </td>
            <td className="py-1 px-2">
              <p>1:00PM/2:00UT Leave Vegas</p>
              <p>3:00PM/4:00UT Shopping Adventure Plus &amp; The Desert Rat</p>
              <p className="flex items-center">
                6:00PM/7:00UT Arrive at Econo Lodge Hurricane{" "}
                <M location={LocationE.EconoLodge} />
              </p>
              <p>
                6:30PM/7:30UT Eat at{" "}
                <a href="https://riverrockroasters.com/">
                  River Rock Roasting Company
                </a>{" "}
                <M location={LocationE.RiverRock} />
              </p>
              <p>8:00PM/9:00UT Relax &amp; Sleep Time</p>
            </td>
          </tr>
          <tr className="even:bg-stone-100 odd:bg-stone-200 text-left">
            <td className="py-1 px-2">
              <p>Sunday</p>
              <a href="https://ropewiki.com/The_Subway"> Subway </a>
              <p>3/29/26</p>
            </td>
            <td className="py-1 px-2">
              <div>
                <p>5:00AM/6:00UT Wake</p>
                <p>
                  6:15AM/7:15UT Meet at one of the following
                  <ul className="list-disc list-inside my3 px-5">
                    <li>
                      Walmart <M location={LocationE.Walmart} />
                    </li>
                    <li>
                      Davis Food And Drug <M location={LocationE.DavisFood} />
                    </li>
                    <li>
                      Maverik <M location={LocationE.Maverick} />
                    </li>
                  </ul>
                </p>
                <p>
                  6:45AM/7:45UT Arrive at Left Fork Trailhead (LFT)
                  <M location={LocationE.LFT} />
                  <ul className="list-disc list-inside my3 px-5">
                    <li>Stage One Car There</li>
                  </ul>
                </p>
                <p>
                  7AM/8UT Arrive at Wildcat Canyon Trailhead (WCT)
                  <M location={LocationE.WCT} />
                  <ul className="list-disc list-inside my3 px-5">
                    <li>Leave Rest Of Cars There</li>
                    <li>Hike 3.5 miles to Subway</li>
                  </ul>
                </p>
                <p>
                  9AM/10UT Arrive At Subway
                  <ul className="list-disc list-inside my3 px-5">
                    <li>Less than 2 miles in Subway</li>
                    <li>4 raps, max 30 feet</li>
                  </ul>
                </p>
                <p>
                  12PM/1UT Finish Subway
                  <ul className="list-disc list-inside my3 px-5">
                    <li>The exit is 3.5 miles</li>
                    <li>There are many river crossings.</li>
                    <li>This will be the slowest part of the event</li>
                    <li>At about the last mile we start climbing (500ft)</li>
                  </ul>
                </p>
                <p>
                  4PM/5UT Arrive at Left Fork Trailhead
                  <M location={LocationE.LFT} />
                  <ul className="list-disc list-inside my3 px-5">
                    <li>Drivers will get into the staged car</li>
                    <li>
                      Takes 30-40 minutes to retrieve the cars from WCT{" "}
                      <M location={LocationE.WCT} />
                    </li>
                  </ul>
                </p>
                <p>5PM/6UT Arrive Back At Hurricane</p>
                <p>7:30PM/8:30UT Arrive Back At Vegas</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <ul className="list-disc list-inside mt-4 mb-8 px-2">
        <li>Annie will pick up the premit Saturday as it is in her name.</li>
        <li>
          Carlton will bring ropes 50'x2 and 100'. Others will help carry.
        </li>
        <li>
          If you have a short rope &lt; 100' and want to bring it, you can.
        </li>
        <li>All times are approximate and conservative.</li>
        <li>Faster crews will beat the times.</li>
        <li>Slower crews will ... Bring headlamps just in case</li>
        <li>
          Subways is a wet canyon and wet suits or dry suits are required.
        </li>
        <li>Even if it is a hot day expect the water to be cold.</li>
        <li>
          Bring a rain jacket to ware over your wet suit to keep you warmer.
        </li>
        <li>
          If you get cold easy you can get an extra{" "}
          <a href="https://a.co/d/03EkA2Dk">jacket</a> to go with your wet suit.
        </li>
        <li>
          I have seen someone do subway with a short wet suit but it is NOT
          recommended.
        </li>
        <li>
          <a href="https://www.adventure.plus/">Adventure Plus</a> canyoneering
          store open Saturday 10AM-4PM
        </li>
        <li>
          <a href="https://thedesertrat.net/">The Desert Rat</a> canyoneering
          store open Saturday 8AM-6PM
        </li>
        <li>
          <a href="https://www.blm.gov/visit/hurricane-cliffs-trail-system">
            BLM Dispersed Camping
          </a>{" "}
          Free?
        </li>
        <li>
          <a href="https://stateparks.utah.gov/parks/sand-hollow/park-fees/">
            Sand Hollow
          </a>{" "}
          Camping $30
        </li>
        <li>
          <a href="https://econolodgehurricane.bookonline.com/hotel/econo-lodge-hurricane-zion-park-area">
            Econo Lodge Hurricane
          </a>{" "}
          Use Google as there are some cheap deals.
        </li>
        <li>
          Optional wet canyon items. Canyoneering stores mentioned above carry
          some items.
          <ul className="list-disc list-inside pl-4">
            <li>
              <a href="https://www.lasportivausa.com/tx-canyon.html">
                La Sportiva Tx Canyon Shoe
              </a>
            </li>
            <li>
              <a href="https://a.co/d/02PRJovs">Neoprene Socks</a>
            </li>
            <li>
              <a href="https://a.co/d/05pYqAdA">Neoprene Gloves</a>
            </li>
            <li>
              <a href="https://a.co/d/0a6P9sDb">Dry Packs</a> or better
            </li>
            <li>
              <a href="https://www.adventure.plus/shop/Canyoneering/Drybags-and-Kegs/p/Imlay-Canyon-Keg-Large-x12765914.htm">
                Dry Keg
              </a>
            </li>
          </ul>
        </li>
        <li>
          <a href="https://zionoutfitter.com/the-narrows-rentals/">
            Zion Outfitter
          </a>{" "}
          One of a number of equipment rental place.
        </li>
      </ul>
    </main>
  );
};

export default Top;
