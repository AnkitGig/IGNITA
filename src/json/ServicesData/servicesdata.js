const imageBaseUrl = process.env.REACT_APP_IMAGE_URL

const stbg = imageBaseUrl + 'homestudybg.svg'
// const imbg = imageBaseUrl + 'eimmigrationbg.svg'
// const mbbg = imageBaseUrl + 'embbsbg.svg'
// const tpbg = imageBaseUrl + 'etestprepbg.svg'
const tpbg = imageBaseUrl + 'hometestprepbg.svg'
const st = imageBaseUrl + 'homestudyabroad.svg'
// const im = imageBaseUrl + 'eimmigration.svg'
// const mb = imageBaseUrl + 'embbs.png'
const tp = imageBaseUrl + 'hometest.svg'

const   servicesdata = [
    {
        background: stbg,
        image: st,
        title: "STUDY ABROAD",
        title2: "Lorem ipsum dolor sit amet consectetur.",
        path: "/dashboard/admission"
    },
    // {
    //     background: imbg,
    //     image: im,
    //     title: "IMMIGRATION",
    //     path: "/immigration"
    // },
    // {
    //     background: mbbg,
    //     image: mb,
    //     title: "MBBS",
    //     path: "/mbbs"
    // },
    {
        background: tpbg,
        image: tp,
        title: "TEST PREP",
        title2: "Lorem ipsum dolor sit amet consectetur.",
        path: "/dashboard/home"
    },
];
export default servicesdata;
