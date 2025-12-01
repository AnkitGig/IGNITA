import { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";

const SAARC_COUNTRIES = new Set([
  "Afghanistan",
  "Bangladesh",
  "Bhutan",
  "Maldives",
  "Nepal",
  "Pakistan",
  "Sri Lanka",
]);

const useFetchAllCountries = () => {
  const [loading, setLoading] = useState(true);
  const [saarcCountries, setSaarcCountries] = useState([]);
  const [nonSaarcCountries, setNonSaarcCountries] = useState([]);
  const cachedCountries = useRef(null); // Cache API response to avoid unnecessary re-fetching

  useEffect(() => {
    if (cachedCountries.current) {
      setSaarcCountries(cachedCountries.current.saarcList);
      setNonSaarcCountries(cachedCountries.current.nonSaarcList);
      setLoading(false);
      return;
    }

    axios
      .get("https://restcountries.com/v3.1/all")
      .then(({ data }) => {
        const countryList = data.map((country) => ({
          label: country.name.common,
          code: country.cca2,
        }));

        const saarcList = [];
        const nonSaarcList = [];

        countryList.forEach((country) => {
          if (SAARC_COUNTRIES.has(country.label)) {
            saarcList.push(country);
          } else {
            nonSaarcList.push(country);
          }
        });

        saarcList.sort((a, b) => a.label.localeCompare(b.label));
        nonSaarcList.sort((a, b) => a.label.localeCompare(b.label));

        cachedCountries.current = { saarcList, nonSaarcList };
        setSaarcCountries(saarcList);
        setNonSaarcCountries(nonSaarcList);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching countries:", error);
        setLoading(false);
      });
  }, []);

  // Memoized function to get countries based on selection
  const getFilteredCountries = useCallback((type) => {
    return type === "SAARC Countries" ? saarcCountries : nonSaarcCountries;
  }, [saarcCountries, nonSaarcCountries]);

  return { loading, getFilteredCountries };
};

export default useFetchAllCountries;
