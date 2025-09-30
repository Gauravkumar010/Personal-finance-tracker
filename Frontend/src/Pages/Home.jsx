import React, { useEffect, useState } from "react";
import { Form, Input, Modal, Select, Table, DatePicker } from "antd";
const { Option } = Select;
import axios from "axios";
import moment from "moment";


import { toast } from "react-toastify";
const { RangePicker } = DatePicker;


function Home() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allTransection, setAllTransection] = useState([]);
  const [frequency, setFrequency] = useState("7");
  const [selecteDate, setSelectedate] = useState([]);
  const [type, setType] = useState("all");

  //  table data
  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      render: (text) => moment(text).format("DD/MM/YYYY"),
    },
    {
      title: "Amount",
      dataIndex: "amount",
    },
    {
      title: "Type",
      dataIndex: "type",
    },
    {
      title: "Category",
      dataIndex: "category",
    },
    {
      title: "Reference",
      dataIndex: "reference",
    },
    {
      title: "Actions",
    },
  ];

  // getAll Transections

  //useEffect Hook

  useEffect(() => {
    const getAllTransection = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        setLoading(true);
        const res = await axios.post("/api/v1/transections/get-transection", {
          userid: user._id,
          frequency,
          selecteDate,
          type,
        });

        setLoading(false);
        setAllTransection(res.data);
        console.log(res.data);
      } catch (error) {
        console.error("Error", error);
        toast.error("Fetch issue with transection");
      }
    };

    getAllTransection();
  }, [frequency, selecteDate,type]);

  // form handling
  const handleSubmit = async (values) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      setLoading(true);
      await axios.post("api/v1/transections/add-transection", {
        ...values,
        userid: user._id,
      });
      setLoading(false);
      toast.success("Transection Added successfully");
      setShowModal(false);
    } catch (error) {
      setLoading(false);
      toast.error("Faild to add transection");
    }
  };

  return (
    <>
      <div className="w-full bg-gray-100 shadow-md px-6 py-3 flex justify-between items-center mt-6  ">
        <div className="text-gray-700 font-medium">
         
            <h6>Select Frequency</h6>
            <Select
              value={frequency}
              onChange={(values) => setFrequency(values)}
            >
              <Select.Option value="7">Last 1 week</Select.Option>
              <Select.Option value="30">Last 1 month</Select.Option>
              <Select.Option value="365">Last 1 year</Select.Option>
              <Select.Option value="custom">Custom</Select.Option>
            </Select>
            {frequency === "custom" && (
              <RangePicker
                value={selecteDate}
                onChange={(values) => setSelectedate(values)}
              />
            )}
          </div>

      <div className=" text-gray-700 font-medium">
            <h6>Type</h6>
            <Select
              value={type}
              onChange={(values) => setType(values)}
            >
              <Select.Option value="income">Income</Select.Option>
              <Select.Option value="expense">Expense</Select.Option>
              <Select.Option value="all">All</Select.Option>
              
            </Select>
          </div>
       
        <div>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Add New
          </button>
        </div>
      </div>
      <div className="mt-4 content">
        <Table columns={columns} dataSource={allTransection} />
      </div>
      <Modal
        title="Add Transection "
        open={showModal}
        onCancel={() => setShowModal(false)}
        footer={false}
      >
        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item label="Amount" name="amount">
            <Input type="text" />
          </Form.Item>
          <Form.Item label="Type" name="type">
            <Select>
              <Select.Option value="Income">Income</Select.Option>
              <Select.Option value="Expense"> Expense</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="Catorgy" name="category">
            <Select>
              <Option value="Salary">Salary</Option>
              <Option value="Tip">Tip</Option>
              <Option value="Project">Project</Option>
              <Option value="Shopping">Shopping</Option>
              <Option value="Food">Food</Option>
              <Option value="Bills">Bills</Option>
              <Option value="Fee">Fee</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Reference" name="reference">
            <Input type="text" />
          </Form.Item>
          <Form.Item label="Date" name="date">
            <Input type="date" />
          </Form.Item>
          <Form.Item label="Description" name="description">
            <Input type="text" />
          </Form.Item>
          <div className="flex flex-row justify-end">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              SAVE
            </button>
          </div>
        </Form>
      </Modal>
    </>
  );
}

export default Home;
