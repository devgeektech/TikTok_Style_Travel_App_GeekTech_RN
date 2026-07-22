import React, { useMemo, useState } from "react"
import ComposableMap from "../lib/ComposableMap"
import ZoomableGroup from "../lib/ZoomableGroup"
import Geographies from "../lib/Geographies"
import Geography from "../lib/Geography"
import * as mapData from "../mapData"

const Map = ({ data, searchedCountryDetails, numbering }: any) => {
  const myMapData = useMemo(() => mapData?.data, [])
  const countriesList =
    data &&
    data[0]?.passport_countries?.map((item) => {
      return item?.country_name?.toLowerCase()
    })
  return (
    <ComposableMap
      projection="mercator"
      projectionConfig={{ scale: 110 }}
      style={{
        maxWidth: "100%",
        width: "100%",
        height: "auto",
        maxHeight: "50%",
        margin: 0,
        padding: 0,
      }}
    >
      <ZoomableGroup center={[5.5, 47.7]} disablePanning>
        <Geographies geography={myMapData}>
          {(geographies, projection) =>
            geographies.map(
              (geography, i) =>
                geography.id !== "ATA" && (
                  <>
                    <Geography
                      key={i}
                      geography={geography}
                      projection={projection}
                      style={{
                        default: {
                          fill:
                            countriesList &&
                            countriesList.includes(geography?.properties?.name.toLowerCase())
                              ? "#49D3BE"
                              : geography?.properties?.name?.toLowerCase() ===
                                searchedCountryDetails?.english_name?.toLowerCase()
                              ? "#FFD159"
                              : "#607D8B10",
                          stroke: "#49D3BE",
                          strokeWidth: 0.75,
                          outline: "none",
                        },
                        hover: {
                          fill: "#607D8B",
                          stroke: "#49D3BE",
                          strokeWidth: 0.75,
                          outline: "none",
                        },
                        // pressed: {
                        //   fill: "#FF5722",
                        //   stroke: "#49D3BE",
                        //   strokeWidth: 0.75,
                        //   outline: "none",
                        // },
                      }}
                    />
                  </>
                ),
            )
          }
        </Geographies>
      </ZoomableGroup>
    </ComposableMap>
  )
}

// const componentShouldUpdate = (preProps, nextProps) => {
//   if (preProps?.numbering?.toString() === nextProps?.numbering?.toString()) {
//     return false
//   } else {
//     return true
//   }
// }

export default Map
