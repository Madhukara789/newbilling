import AgGridTable from "./components/AgGridTable";
import BarcodeDetect from "./components/BarcodeDetect";
import DateRangePickerComponent from "./components/DateRangePicker"
import { CiSearch } from "react-icons/ci";
import SelectedTable from "./components/SelectedTable";
import ExportToPdf from "./components/ExportToPdf";
import { useSelector } from "react-redux";
import BarcodeScanner from "./components/BarcodeScanner";


function App() {
  const storeBarcodeData = useSelector((state) => state.product.selectedProducts);

  return (
    <div>
      <div className="text-center font-semibold lg:mb-10 mb-4 text-lg text-white [background:linear-gradient(103.45deg,_rgb(97,65,25)_-11.68%,_rgb(205,154,80)_48.54%,_rgb(97,65,25)_108.76%)] shadow-2xl py-2 ">BARCODE  DETECTOR</div>
      <div className=" grid md:flex md:flex-row lg:flex lg:flex-row lg:justify-start  items-center justify-center lg:gap-10 gap-4" >
        <div className="grid">
          <label className="text-[#614119] font-semibold">
            Search
          </label>
          <div className="flex items-center gap-2 py-2 pl-1 border border-[#cd9a50]  rounded cursor-pointer">
            <div><CiSearch color="#cd9a50" /></div>
            <div>
              <BarcodeDetect />
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#614119] font-semibold">Select Start-Date and End-Date</p>
          <div><DateRangePickerComponent /></div>
        </div>
      </div>

      {/* <div className="">
        <BarcodeScanner />
      </div> */}


      <div className="flex items-center justify-center lg:my-5 my-8 ">
        <AgGridTable />
      </div>


      {
        storeBarcodeData && storeBarcodeData?.length > 0 && <>
          <p className="font-extrabold text-[#614119]">SCANNED PRODUCTS</p>
          <SelectedTable />
          <div className="flex flex-row justify-end my-5">
            <ExportToPdf />
          </div>
        </>
      }
    </div>
  )
}

export default App
