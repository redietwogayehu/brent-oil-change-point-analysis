import { useEffect, useState } from "react";
import axios from "axios";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

import "./App.css";


function App() {

  const [prices, setPrices] = useState([]);
  const [events, setEvents] = useState([]);
  const [impact, setImpact] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {

    Promise.all([

      axios.get("http://127.0.0.1:5000/prices"),
      axios.get("http://127.0.0.1:5000/events"),
      axios.get("http://127.0.0.1:5000/impact")

    ])

    .then(([priceRes, eventRes, impactRes]) => {


      // reduce chart load
      setPrices(priceRes.data.filter((_, index) => index % 10 === 0));

      setEvents(eventRes.data);

      setImpact(
        impactRes.data.filter(
          item => item.Event
        )
      );

      setLoading(false);

    })

    .catch(err => {

      console.error(err);

      setError(
        "Unable to connect to Flask API"
      );

      setLoading(false);

    });


  }, []);



  if (loading) {

    return (
      <h2>
        Loading dashboard...
      </h2>
    );

  }


  if (error) {

    return (
      <h2>
        {error}
      </h2>
    );

  }



  return (

    <div className="container">


      <h1>
        Brent Oil Change Point Dashboard
      </h1>



      <h2>
        Brent Oil Price Trend
      </h2>


      <ResponsiveContainer
        width="100%"
        height={400}
      >

        <LineChart data={prices}>


          <CartesianGrid
            strokeDasharray="3 3"
          />


          <XAxis
            dataKey="Date"
            hide
          />


          <YAxis />


          <Tooltip />


          <Line
            type="monotone"
            dataKey="Price"
            dot={false}
          />


        </LineChart>


      </ResponsiveContainer>




      <h2>
        Major Oil Market Events
      </h2>


      <table>


        <thead>

          <tr>

            <th>Date</th>
            <th>Event</th>
            <th>Category</th>

          </tr>

        </thead>



        <tbody>


          {
            events.map(
              (event,index)=>(

                <tr key={index}>

                  <td>
                    {event.Date}
                  </td>


                  <td>
                    {event.Event}
                  </td>


                  <td>
                    {event.Category}
                  </td>


                </tr>

              )
            )
          }


        </tbody>


      </table>





      <h2>
        Event Price Impact (%)
      </h2>


      <ResponsiveContainer
        width="100%"
        height={400}
      >

        <BarChart data={impact}>


          <CartesianGrid
            strokeDasharray="3 3"
          />


          <XAxis
            dataKey="Event"
            angle={-35}
            textAnchor="end"
            height={100}
          />


          <YAxis />


          <Tooltip />


          <Bar
            dataKey="Impact_Percentage"
          />


        </BarChart>


      </ResponsiveContainer>



    </div>

  );

}


export default App;