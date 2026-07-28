import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
  Select,
  Modal,
  ListBox,
  Calendar,
  DateField,
  DatePicker,
  Fieldset,
} from "@heroui/react";

const PostProject = () => {
  const [extraFields, setExtraFields] = useState([
    { id: Date.now(), name: "", link: "" },
  ]);

  const addField = () => {
    setExtraFields([...extraFields, { id: Date.now(), name: "", link: "" }]);
  };

  const handleChange = (id, key, value) => {
    setExtraFields((fields) =>
      fields.map((f) => (f.id === id ? { ...f, [key]: value } : f)),
    );
  };

  const removeField = (id) => {
    setExtraFields((fields) => fields.filter((f) => f.id !== id));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      stackName: formData.get("stackName"),
      description: formData.get("description"),
      stacks: formData.getAll("stacks"),
      additionalInfo: extraFields
        .filter((f) => f.name || f.link)
        .map((f) => ({ name: f.name, link: f.link })),
    };
    console.log(data);
  };

  return (
    <Modal>
      <Button variant="secondary">
        <FaPlus />
        Add Tech Stack
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[480px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Add Project</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
                {/* Title */}
                <TextField isRequired name="stackName">
                  <Label>Project Title</Label>
                  <Input
                    placeholder="Enter project title"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                {/* Description */}
                <TextField isRequired name="description">
                  <Label>Project Description</Label>
                  <Input
                    placeholder="Enter project description"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                {/* Stacks */}
                <Select
                  isRequired
                  name="stacks"
                  className="w-full"
                  placeholder="Select stacks used"
                  selectionMode="multiple"
                >
                  <Label>Stacks</Label>
                  <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox selectionMode="multiple">
                      <ListBox.Item id="nextjs" textValue="Next.js">
                        Next.js <ListBox.ItemIndicator />
                      </ListBox.Item>
                      <ListBox.Item id="expressjs" textValue="Express.js">
                        Express.js <ListBox.ItemIndicator />
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>

                {/* Submission Date */}
                <DatePicker isRequired name="submissionDate" className="w-full">
                  <Label>Submission Date</Label>
                  <DateField.Group fullWidth>
                    <DateField.Input>
                      {(segment) => <DateField.Segment segment={segment} />}
                    </DateField.Input>
                    <DateField.Suffix>
                      <DatePicker.Trigger>
                        <DatePicker.TriggerIndicator />
                      </DatePicker.Trigger>
                    </DateField.Suffix>
                  </DateField.Group>
                  <DatePicker.Popover>
                    <Calendar aria-label="Event date">
                      <Calendar.Header>
                        <Calendar.YearPickerTrigger>
                          <Calendar.YearPickerTriggerHeading />
                          <Calendar.YearPickerTriggerIndicator />
                        </Calendar.YearPickerTrigger>
                        <Calendar.NavButton slot="previous" />
                        <Calendar.NavButton slot="next" />
                      </Calendar.Header>
                      <Calendar.Grid>
                        <Calendar.GridHeader>
                          {(day) => (
                            <Calendar.HeaderCell>{day}</Calendar.HeaderCell>
                          )}
                        </Calendar.GridHeader>
                        <Calendar.GridBody>
                          {(date) => <Calendar.Cell date={date} />}
                        </Calendar.GridBody>
                      </Calendar.Grid>
                      <Calendar.YearPickerGrid>
                        <Calendar.YearPickerGridBody>
                          {({ year }) => (
                            <Calendar.YearPickerCell year={year} />
                          )}
                        </Calendar.YearPickerGridBody>
                      </Calendar.YearPickerGrid>
                    </Calendar>
                  </DatePicker.Popover>
                </DatePicker>

                {/* Additional Info */}
                <Fieldset className="rounded p-3">
                  <Label className="font-semibold">
                    Additional Information
                  </Label>
                  {extraFields.map((field) => (
                    <div
                      key={field.id}
                      className="flex flex-wrap items-center gap-2 mb-2"
                    >
                      <TextField className="flex-1">
                        <Input
                          className="border border-gray-700"
                          placeholder="Deployment / GitHub name"
                          value={field.name}
                          onChange={(e) =>
                            handleChange(field.id, "name", e.target.value)
                          }
                        />
                      </TextField>
                      <TextField className="flex-1">
                        <Input
                          className="border border-gray-700"
                          placeholder="Link"
                          value={field.link}
                          onChange={(e) =>
                            handleChange(field.id, "link", e.target.value)
                          }
                        />
                      </TextField>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => removeField(field.id)}
                      >
                        ❌
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="secondary"
                    className="mt-2"
                    onClick={addField}
                  >
                    + Add More
                  </Button>
                </Fieldset>

                {/* Submit + Reset */}
                <div className="flex gap-2">
                  <Button type="submit">
                    <Check /> Post
                  </Button>
                  <Button type="reset" variant="secondary">
                    Reset
                  </Button>
                </div>
              </Form>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default PostProject;
