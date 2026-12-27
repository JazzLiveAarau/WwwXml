// File: JazzGuestsXml.js
// Date: 2026-12-27
// Author: Gunnar Lidén

// File content
// =============
//
// Class for the jazz guests XML files JazzGuests.xml and JazzGuestsUploaded.xml
class JazzGuestsXml
{
    // Creates the instance of the class
    // i_callback_function_name: Function that shall be called after loading
    // i_n_level_xml:            Directory levels to /www/XML/
    // i_b_update_xml:           Eq. false: JazzGuests.xml Eq. true: azzGuestsUpload.xml
    constructor(i_callback_function_name, i_n_level_xml, i_b_update_xml) 
    {
        // Member variables
        // ================

        // Call back function name
        this.m_callback_function_name = i_callback_function_name;

        // Directory levels to /www/XML/
        this.m_n_level_xml = i_n_level_xml;

        // Boolean telling if JazzGuestsUploaded.xml shall be used
        this.m_b_update_xml = i_b_update_xml;

        // Path and name of XML file in the computer
        this.m_xml_file_name_local = 'XmlTestData/JazzGuestsTestData.xml';

        // Path and name of the upload XML file in the computer
        this.m_xml_file_name_upload_local = 'XmlTestData/JazzGuestsUploadTestData.xml';

        // The jazz application xml object
        this.m_object_xml = null;

        // Object holding the tags
        this.m_tags = new JazzGuestsTags();

        // Flag that a node value not have been set
        this.m_not_yet_set_node_value = "NotYetSetNodeValue";

        // Loads the XML object for aapplication file and calls the function m_callback_function_name
        this.loadOneXmlFile(this, this.getXmlJazzGuestsFileName(), this.m_callback_function_name);

    } // constructor

    static statusPendingRecordInUploaded()
    {
        return 'PendingRecordInUploaded';
    }

    static statusDescriptionPendingRecordInUploaded()
    {
        return 'User uploaded to JazzGuestsLoaded.xml. Admin uploads to homepage';
    }

    static statusAdminAddedOrChecked()
    {
        return 'AddedOrCheckedRecordByAdmin';
    }

    static statusDescriptionAdminAddedOrChecked()
    {
        return 'Admin has moved from JazzGuestsLoaded.xml or added directly';
    }

    static statusTestAdminAddedOrChecked()
    {
        return 'TEST_AddedOrCheckedRecordByAdmin';
    }

    static statusDescriptionTestAdminAddedOrChecked()
    {
        return 'TEST Admin has moved from JazzGuestsLoaded.xml or added directly';
    }

    static statusUserUploadedRecordToHomepage()
    {
        return 'UploadedRecordByGuestToHomepage';
    }

    static statusDescriptionUserUploadedRecordToHomepage()
    {
        return 'User uploaded to JazzGuests.xml. Admin checks record';
    }

    // Returns the status description for a given status key
    getStatusDescription(i_status_key)
    {
        if (i_status_key == JazzGuestsXml.statusPendingRecordInUploaded())
        {
            return JazzGuestsXml.statusDescriptionPendingRecordInUploaded();
        }
        else if (i_status_key == JazzGuestsXml.statusAdminAddedOrChecked())
        {
            return JazzGuestsXml.statusDescriptionAdminAddedOrChecked();
        }
        else if (i_status_key == JazzGuestsXml.statusTestAdminAddedOrChecked())
        {
            return JazzGuestsXml.statusDescriptionTestAdminAddedOrChecked();
        }
        else if (i_status_key == JazzGuestsXml.statusUserUploadedRecordToHomepage())
        {
            return JazzGuestsXml.statusDescriptionUserUploadedRecordToHomepage();
        }
        else
        {
            return 'No description of status key= ' + i_status_key;
        }

    } // getStatusDescription

    // Sets the XML object
    setXmlObject(i_object_xml)
    {
        this.m_object_xml = i_object_xml;

    } // setXmlObject

    // Returns the XML object
    getXmlObject()
    {
        return this.m_object_xml;

    } // getXmlObject    

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// Start Get Guest Data ////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Returns the guest record year
    getGuestYear(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestYear(), i_record_number);
        
    } // getGuestYear

    // Returns the guest record month
    getGuestMonth(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestMonth(), i_record_number);
        
    } // getGuestMonth

    // Returns the guest record day
    getGuestDay(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestDay(), i_record_number);
        
    } // getGuestDay

    // Returns the guest record band
    getGuestBand(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestBand(), i_record_number);
        
    } // getGuestBand

    // Returns the guest record musicians
    getGuestMusicians(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestMusicians(), i_record_number);
        
    } // getGuestMusicians

    // Returns the guest record header
    getGuestHeader(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestHeader(), i_record_number);
        
    } // getGuestHeader

    // Returns the guest record text
    getGuestText(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestText(), i_record_number);
        
    } // getGuestText

    // Returns the guest record names
    getGuestNames(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestNames(), i_record_number);
        
    } // getGuestNames

    // Returns the guest record remark
    getGuestRemark(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestRemark(), i_record_number);
        
    } // getGuestRemark

    // Returns the guest record file name
    getGuestFileName(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestFileName(), i_record_number);
        
    } // getGuestFileName

    // Returns the guest record file type
    getGuestFileType(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestFileType(), i_record_number);
        
    } // getGuestFileType

    // Returns the guest record avatar
    getGuestAvatar(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestAvatar(), i_record_number);
        
    } // getGuestAvatar

    // Returns the guest record email
    getGuestEmail(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestEmail(), i_record_number);
        
    } // getGuestEmail

    // Returns the guest record telephone
    getGuestTelephone(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestTelephone(), i_record_number);
        
    } // getGuestTelephone

    // Returns the guest record status
    getGuestStatus(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestStatus(), i_record_number);
        
    } // getGuestStatus

    // Returns true if the guest record status is pending record in XML uploaded
    isGuestStatusPendingRecordInUpdate(i_record_number)
    {
        if (this.getGuestStatus(i_record_number) == JazzGuestsXml.statusPendingRecordInUploaded())
        {
            return true;
        }
        else
        {
            return false;
        }

    } // isGuestStatusPendingRecordInUpdate

    // Returns true if the guest record status is added or checked by an administrator
    isGuestStatusAddedOrCheckedByAdmin(i_record_number)
    {
        if (this.getGuestStatus(i_record_number) == JazzGuestsXml.statusAdminAddedOrChecked())
        {
            return true;
        }
        else
        {
            return false;
        }

    } // isGuestStatusAddedOrCheckedByAdmin

    // Returns true if the guest record status is TEST added or checked by an administrator 
    isGuestStatusTestAddedOrCheckedByAdmin(i_record_number)
    {
        if (this.getGuestStatus(i_record_number) == JazzGuestsXml.statusTestAdminAddedOrChecked())
        {
            return true;
        }
        else
        {
            return false;
        }

    } // isGuestStatusTestAddedOrCheckedByAdmin

    // Returns true if the guest record status is uploaded by guest directly to homepage
    isGuestStatusUploadedByGuestToHomepage(i_record_number)
    {
        if (this.getGuestStatus(i_record_number) == JazzGuestsXml.statusUserUploadedRecordToHomepage())
        {
            return true;
        }
        else
        {
            return false;
        }

    } // isGuestStatusUploadedByGuestToHomepage

    // Returns the guest record publish flag as string
    getGuestPublish(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestPublish(), i_record_number);
        
    } // getGuestPublish

    // Returns the guest record publish flag as boolean
    getGuestPublishBool(i_record_number)
    {
        var flag_str = this.getGuestPublish(i_record_number);

        if ("TRUE" == flag_str)
        {
            return true;
        }
        else
        {
            return false;
        }
        
    } // getGuestPublishBool

    // Returns the guest record registration as string
    getGuestRegNumber(i_record_number)
    {
        return this.getGuestNodeValue(this.m_tags.getGuestRegNumber(), i_record_number);
        
    } // getGuestRegNumber

    // Returns the guest record registration as integer
    getGuestRegNumberInt(i_record_number)
    {
        var node_value_str = this.getGuestRegNumber(i_record_number);

        return parseInt(node_value_str);
        
    } // getGuestRegNumberInt

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// End Get Guest Data //////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// Start Set Guest Data ////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Sets the guest record year
    setGuestYear(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestYear(), i_record_number, i_node_value);
        
    } // setGuestYear


    // Sets the guest record month
    setGuestMonth(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestMonth(), i_record_number, i_node_value);
        
    } // setGuestMonth

    // Sets the guest record day
    setGuestDay(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestDay(), i_record_number, i_node_value);
        
    } // setGuestDay

    // Sets the guest record band
    setGuestBand(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestBand(), i_record_number, i_node_value);
        
    } // setGuestBand

    // Sets the guest record musicians
    setGuestMusicians(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestMusicians(), i_record_number, i_node_value);
        
    } // setGuestMusicians

    // Sets the guest record header
    setGuestHeader(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestHeader(), i_record_number, i_node_value);
        
    } // setGuestHeader

    // Sets the guest record text
    setGuestText(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestText(), i_record_number, i_node_value);
        
    } // setGuestText

    // Sets the guest record names
    setGuestNames(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestNames(), i_record_number, i_node_value);
        
    } // setGuestNames

    // Sets the guest record remark
    setGuestRemark(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestRemark(), i_record_number, i_node_value);
        
    } // setGuestRemark

    // Sets the guest record file name
    setGuestFileName(i_record_number, i_node_value)
    {
        return this.setGuestNodeValue(this.m_tags.getGuestFileName(), i_record_number, i_node_value);
        
    } // setGuestFileName

   // Sets the guest record file type
   setGuestFileType(i_record_number, i_node_value)
   {
       return this.setGuestNodeValue(this.m_tags.getGuestFileType(), i_record_number, i_node_value);
       
   } // setGuestFileType

   // Sets the guest record avatar
   setGuestAvatar(i_record_number, i_node_value)
   {
       return this.setGuestNodeValue(this.m_tags.getGuestAvatar(), i_record_number, i_node_value);
       
   } // setGuestAvatar

   // Sets the guest record email
   setGuestEmail(i_record_number, i_node_value)
   {
       return this.setGuestNodeValue(this.m_tags.getGuestEmail(), i_record_number, i_node_value);
       
   } // setGuestEmail

   // Sets the guest record telephone
   setGuestTelephone(i_record_number, i_node_value)
   {
        return this.setGuestNodeValue(this.m_tags.getGuestTelephone(), i_record_number, i_node_value);
        
   } // setGuestTelephone   

   // Sets the guest record status
   setGuestStatus(i_record_number, i_node_value)
   {
        return this.setGuestNodeValue(this.m_tags.getGuestStatus(), i_record_number, i_node_value);
        
   } // setGuestStatus  

   // Sets the guest record status to pending record in XMK update
   setGuestStatusPendingRecordInUpdate(i_record_number)
   {
        return this.setGuestNodeValue(this.m_tags.getGuestStatus(), i_record_number, JazzGuestsXml.statusPendingRecordInUploaded());
        
   } // setGuestStatusPendingRecordInUpdate  

   // Sets the guest record status to added or checked by an administrator
   setGuestStatusAddedOrCheckedByAdmin(i_record_number)
   {
        return this.setGuestNodeValue(this.m_tags.getGuestStatus(), i_record_number, JazzGuestsXml.statusAdminAddedOrChecked());
        
   } // setGuestStatusAddedOrCheckedByAdmin

   // Sets the guest record status to uploaded directly to homepage by guest
   setGuestStatusUploadedByGuestToHomepage(i_record_number)
   {
        return this.setGuestNodeValue(this.m_tags.getGuestStatus(), i_record_number, JazzGuestsXml.statusUserUploadedRecordToHomepage());
        
   } // setGuestStatusUploadedByGuestToHomepage

   // Sets the guest record status to TEST added or checked by an administrator
   setGuestStatusTestAddedOrCheckedByAdmin(i_record_number)
   {
        return this.setGuestNodeValue(this.m_tags.getGuestStatus(), i_record_number, JazzGuestsXml.statusTestAdminAddedOrChecked());
        
   } // setGuestStatusTestAddedOrCheckedByAdmin	

   // Sets the guest record publish flag as string
   setGuestPublish(i_record_number, i_node_value)
   {
       return this.setGuestNodeValue(this.m_tags.getGuestPublish(), i_record_number, i_node_value);
       
   } // setGuestPublish

   // Sets the guest record publish flag as string
   setGuestPublishBool(i_record_number, i_node_value_boolean)
   {
      if (i_node_value_boolean)
      {
          this.setGuestPublish(i_record_number, "TRUE");
      }
      else
      {
          this.setGuestPublish(i_record_number, "FALSE");
      }
       
   } // setGuestPublishBool

   // Sets the guest record registration number as string
   setGuestRegNumber(i_record_number, i_node_value)
   {
       return this.setGuestNodeValue(this.m_tags.getGuestRegNumber(), i_record_number, i_node_value);
       
   } // setGuestRegNumber

   // Sets the guest record registration number as int
   setGuestRegNumberInt(i_record_number, i_node_value_int)
   {
       var node_value_str = i_node_value_int.toString();

       return this.setGuestRegNumber(i_record_number, node_value_str);
       
   } // setGuestRegNumberInt

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// End Set Guest Data //////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

	///////////////////////////////////////////////////////////////////////////
	///////////////////////// Start Append Guest Node  ////////////////////////
    ///////////////////////////////////////////////////////////////////////////

	// https://www.webdeveloper.com/forum/d/231973-append-xml-node-in-javascript/3

	// Appends a guest node   
    appendGuestNode()
    {
        var new_guest = this.getXmlObject().createElement(this.m_tags.getGuest());

        var year_node = this.getXmlObject().createElement(this.m_tags.getGuestYear());
        var year_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        year_node.appendChild(year_text);
        new_guest.appendChild(year_node);

        var month_node = this.getXmlObject().createElement(this.m_tags.getGuestMonth());
        var month_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        month_node.appendChild(month_text);
        new_guest.appendChild(month_node);

        var day_node = this.getXmlObject().createElement(this.m_tags.getGuestDay());
        var day_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        day_node.appendChild(day_text);
        new_guest.appendChild(day_node);

        var band_node = this.getXmlObject().createElement(this.m_tags.getGuestBand());
        var band_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        band_node.appendChild(band_text);
        new_guest.appendChild(band_node);

        var musicians_node = this.getXmlObject().createElement(this.m_tags.getGuestMusicians());
        var musicians_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        musicians_node.appendChild(musicians_text);
        new_guest.appendChild(musicians_node);

        var header_node = this.getXmlObject().createElement(this.m_tags.getGuestHeader());
        var header_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        header_node.appendChild(header_text);
        new_guest.appendChild(header_node);

        var text_node = this.getXmlObject().createElement(this.m_tags.getGuestText());
        var text_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        text_node.appendChild(text_text);
        new_guest.appendChild(text_node);

        var names_node = this.getXmlObject().createElement(this.m_tags.getGuestNames());
        var names_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        names_node.appendChild(names_text);
        new_guest.appendChild(names_node);

        var remark_node = this.getXmlObject().createElement(this.m_tags.getGuestRemark());
        var remark_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        remark_node.appendChild(remark_text);
        new_guest.appendChild(remark_node);

        var file_name_node = this.getXmlObject().createElement(this.m_tags.getGuestFileName());
        var file_name_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        file_name_node.appendChild(file_name_text);
        new_guest.appendChild(file_name_node);

        var file_type_node = this.getXmlObject().createElement(this.m_tags.getGuestFileType());
        var file_type_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        file_type_node.appendChild(file_type_text);
        new_guest.appendChild(file_type_node);

        var avatar_node = this.getXmlObject().createElement(this.m_tags.getGuestAvatar());
        var avatar_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        avatar_node.appendChild(avatar_text);
        new_guest.appendChild(avatar_node);

        var email_node = this.getXmlObject().createElement(this.m_tags.getGuestEmail());
        var email_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        email_node.appendChild(email_text);
        new_guest.appendChild(email_node);

        var telephone_node = this.getXmlObject().createElement(this.m_tags.getGuestTelephone());
        var telephone_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        telephone_node.appendChild(telephone_text);
        new_guest.appendChild(telephone_node);

        var status_node = this.getXmlObject().createElement(this.m_tags.getGuestStatus());
        var status_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        status_node.appendChild(status_text);
        new_guest.appendChild(status_node);

        var publish_node = this.getXmlObject().createElement(this.m_tags.getGuestPublish());
        var publish_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        publish_node.appendChild(publish_text);
        new_guest.appendChild(publish_node);

        var reg_number_node = this.getXmlObject().createElement(this.m_tags.getGuestRegNumber());
        var reg_number_text = this.getXmlObject().createTextNode(this.m_not_yet_set_node_value);
        reg_number_node.appendChild(reg_number_text);
        new_guest.appendChild(reg_number_node);

        this.getXmlObject().documentElement.appendChild(new_guest);	

    } // appendGuestNode
	   
	///////////////////////////////////////////////////////////////////////////
	///////////////////////// End Append Guest Node  //////////////////////////
    ///////////////////////////////////////////////////////////////////////////

	///////////////////////////////////////////////////////////////////////////
	///////////////////////// Start Delete Guest Node  ////////////////////////
    ///////////////////////////////////////////////////////////////////////////

	// Deletes a guest node   
    deleteGuestNode(i_record_number)
    {
        if (!this.checkJazzGuestsXml()){ return false; }

        var n_records = this.getNumberOfGuestRecords();
        
        if (i_record_number < 1 || i_record_number > n_records)
        {
            alert("JazzGuestsXml.deleteGuestNode Record number is not between 1 and " + n_records.toString());
            return false;		
        }

        var guest_rec_nodes = this.getXmlObject().getElementsByTagName(this.m_tags.getGuest());

        var guest_rec_node = guest_rec_nodes[i_record_number-1];

        guest_rec_node.parentNode.removeChild(guest_rec_node);

    } // deleteGuestNode

	///////////////////////////////////////////////////////////////////////////
	///////////////////////// End Delete Guest Node  //////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// Start Utility Functions /////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Initialize the last (appended) gust node for a file of type IMG
    initAppendedForImg()
    {
        var n_records = this.getNumberOfGuestRecords();

        var current_date = new Date();
        var current_year = current_date.getFullYear();
        var current_month = current_date.getMonth() + 1;
        var current_day = current_date.getDate();

        this.setGuestYear(n_records, current_year.toString());

        this.setGuestMonth(n_records, current_month.toString());

        this.setGuestDay(n_records, current_day.toString());

        this.setGuestFileType(n_records, "IMG");

        this.setGuestPublishBool(n_records, false);

        this.setGuestRegNumberInt(n_records, this.getNextRegNumberInt());

    } // initAppendedForImg

    getNextRegNumberInt()
    {
        var n_records = this.getNumberOfGuestRecords();

        var max_record_number = -1;

        for (var record_number=1; record_number <= n_records; record_number++)
        {
            var reg_number_str = this.getGuestRegNumber(record_number);

            if (reg_number_str.length > 1) // Only last one may not be set
            {
                var reg_number_int = this.getGuestRegNumberInt(record_number);

                if (reg_number_int > max_record_number)
                {
                    max_record_number = reg_number_int;
                }

            } // defined
        } // record_number

        var ret_number_int = max_record_number + 1;

        return ret_number_int;

    } // getNextRegNumberInt

    // Get an array of record numbers with file type IMG that can be published
    getRecordsImageArray()
    {
        var record_numbers_image_array = [];
    
        var index_out = -1;
    
        var n_records = this.getNumberOfGuestRecords();
    
        for (var record_number=1; record_number <= n_records; record_number++)
        {
    
            var file_type =  this.getGuestFileType(record_number);

            var record_publish =  this.getGuestPublish(record_number);
    
            if (file_type == 'IMG' && record_publish == "TRUE")
            {
                index_out = index_out + 1;
    
                record_numbers_image_array[index_out] = record_number;
            }
           
        } // record_number
    
        if (index_out == -1)
        {
            alert("JazzGuestsXml.getRecordsImageArray failed");
    
            return null;
        }

        return record_numbers_image_array;
    
    } // getRecordsImageArray

    // Get an array of JazzGuest records with the file type IMG that can be published
    getJazzGuestArray()
    {
        var jazz_guest_record_array = [];
    
        var index_out = -1;
    
        var n_records = this.getNumberOfGuestRecords();
    
        for (var record_number=1; record_number <= n_records; record_number++)
        {
    
            var file_type =  this.getGuestFileType(record_number);

            var record_publish =  this.getGuestPublish(record_number);
    
            if (file_type == 'IMG' && record_publish == "TRUE")
            {
                var jazz_guest_record = new JazzGuest();

                jazz_guest_record.setJazzGuestRecord(this, record_number);

                index_out = index_out + 1;
    
                jazz_guest_record_array[index_out] = jazz_guest_record;
            }
           
        } // record_number
    
        if (index_out == -1)
        {
            alert("JazzGuestsXml.getRecordsImageArray failed");
    
            return null;
        }

        return jazz_guest_record_array;
    
    } // getRecordsImageArray

    // Get string array with all headers
    getHeaderArray()
    {
        var record_header_array = [];
    
        var n_records = this.getNumberOfGuestRecords();
    
        for (var record_number=1; record_number <= n_records; record_number++)
        {
    
            var header_txt =  this.getGuestHeader(record_number);

            record_header_array[record_number - 1] = header_txt;

        }

        return record_header_array;

    } // getHeaderArray

    // Returns the record number for a given registration number <JazzGuestRegNumber>
    // Returns negative number if a record not is found
    getRecordNumberForRegistrationNumber(i_registration_number)
    {
        var ret_record_number = -1;

        var n_records = this.getNumberOfGuestRecords();
    
        for (var record_number=1; record_number <= n_records; record_number++)
        {
    
            var registration_number =  this.getGuestRegNumber(record_number);

            if (registration_number == i_registration_number)
            {
                ret_record_number = record_number;

                break;
            }
            
        }

        return ret_record_number;

    } // getRecordNumberForRegistrationNumber

    // Delete all guest records from the XML object
    deleteAllGuestRecords()
    {
        var guest_rec_nodes = this.getXmlObject().getElementsByTagName(this.m_tags.getGuest());

        for (var i_record_number = guest_rec_nodes.length; i_record_number >= 1; i_record_number--)
        {
            var guest_rec_node = guest_rec_nodes[i_record_number-1];

            guest_rec_node.parentNode.removeChild(guest_rec_node);
        }

    } // deleteAllGuestRecords

    // Get an array of JazzGuest records with the file type IMG that can be published
    getJazzGuestArrayFromRegNumberList(i_reg_number_list)
    {
        var jazz_guest_record_array = [];

        if (!i_reg_number_list || i_reg_number_list.length == 0)
        {
            alert("JazzGuestsXml.getJazzGuestArrayFromRegNumberList failed: empty registration number list");

            return jazz_guest_record_array;
        }
    
        var index_out = -1;
    
        var n_records = this.getNumberOfGuestRecords();
    
        for (var record_number=1; record_number <= n_records; record_number++)
        {
            var registration_number =  this.getGuestRegNumber(record_number);

            // console.log("Checking registration number: " + registration_number);

            if (!this.regNumberIsInList(registration_number, i_reg_number_list))
            {
                // console.log("Registration number not in list: " + registration_number);
                continue;
            }
            else
            {
                // console.log("Registration number in list: " + registration_number);

                var jazz_guest_record = new JazzGuest();

                jazz_guest_record.setJazzGuestRecord(this, record_number);

                index_out = index_out + 1;

                jazz_guest_record_array[index_out] = jazz_guest_record;
            }
           
        } // record_number
    
        if (index_out == -1)
        {
            alert("JazzGuestsXml.getJazzGuestArrayFromRegNumberList failed");
    
            return null;
        }

        return jazz_guest_record_array;
    
    } // getJazzGuestArrayFromRegNumberList

    // Return true if the registration number is in the list, false otherwise
    regNumberIsInList(i_reg_number, i_reg_number_list)
    {
        for (var index_list = 0; index_list < i_reg_number_list.length; index_list++)
        {
            if (i_reg_number == i_reg_number_list[index_list])
            {
                return true;
            }
        }

        return false;
    } // regNumberIsInList

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// End Member Utility Functions ////////////////////
    ///////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////
    /////// Start Load Functions //////////////////////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Load the XML file.
    // https://codeburst.io/javascript-what-the-heck-is-a-callback-aba4da2deced
    // i_object_xml is the instance of this class. Call of this.setXmlObject
    // does not work, while this= jazz_xmlhttp 
    loadOneXmlFile(i_object_xml, i_path_file_name_xml, i_callback_function_name)
    {
    // Request server object for the XML file
    var jazz_xmlhttp = new XMLHttpRequest();
    
    // Event function: The server will return state and status 
    // from object functions open and send.
    jazz_xmlhttp.onreadystatechange = function() 
    {
        if (jazz_xmlhttp.readyState == 4 && jazz_xmlhttp.status == 200) 
        {
            var xml_object = jazz_xmlhttp.responseXML;

            i_object_xml.setXmlObject(xml_object);

            i_callback_function_name();    
        }
        else if (jazz_xmlhttp.readyState == 4 && jazz_xmlhttp.status == 404) 
        {
            alert("Error 404: File " + i_path_file_name_xml + " not found" );
        }	
    };
    
    // Open the file
    jazz_xmlhttp.open("GET", i_path_file_name_xml, true);
    
    jazz_xmlhttp.setRequestHeader('Cache-Control', 'no-cache');
        
    jazz_xmlhttp.send();	

    } // loadOneXmlFile

    ///////////////////////////////////////////////////////////////////////////
    /////// End Load Functions ////////////////////////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// Start Number Guest Items  ///////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Returns the number of guest records
    getNumberOfGuestRecords()
    {
        var ret_n_records = -1;

        if (!this.checkJazzGuestsXml()){ return ret_n_records; }

        var guest_rec_nodes = this.getXmlObject().getElementsByTagName(this.m_tags.getGuest());

        ret_n_records = guest_rec_nodes.length;

        return ret_n_records;

    } // getNumberOfGuestRecords
  

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// End Number Guest Items //////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// Start Record Node Value  ////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Returns the guest node value for a given guest record number and a tag name
    getGuestNodeValue(i_record_tag, i_record_number)
    {
        var ret_data = '';
        
        if (!this.checkJazzGuestsXml()){ return ret_data; }

        var n_records = this.getNumberOfGuestRecords();
        
        if (i_record_number < 1 || i_record_number > n_records)
        {
            alert("JazzGuestsXml.getNodeValue Record number is not between 1 and " + n_records.toString());
            return ret_data;		
        }
            
        var guest_rec_nodes = this.getXmlObject().getElementsByTagName(this.m_tags.getGuest());

        var guest_rec_node = guest_rec_nodes[i_record_number-1];
        
        var xml_node_value = this.getNodeValueTagName(guest_rec_node, i_record_tag);
        
        ret_data = this.removeFlagNodeValueNotSet(xml_node_value);
        
        return ret_data;
        
    } // getGuestNodeValue

    // Sets the guest node value for a given guest record number and a tag name
    setGuestNodeValue(i_record_tag, i_record_number, i_guest_record_node_value)
    {	
        if (!this.checkJazzGuestsXml()){ return; }

        var n_records = this.getNumberOfGuestRecords();
        
        if (i_record_number < 1 || i_record_number > n_records)
        {
            alert("JazzGuestsXml.setJazzTaskNodeValue Record number is not between 1 and " + n_records.toString());
            
            return;		
        }
            
        var guest_rec_nodes = this.getXmlObject().getElementsByTagName(this.m_tags.getGuest());

        var guest_rec_node = guest_rec_nodes[i_record_number-1];
        
        var node_value = this.setFlagNodeValueIsNotSetForEmptyString(i_guest_record_node_value);
        
        this.setNodeValue(guest_rec_node, i_record_tag, node_value);
        
    } // setGuestNodeValue

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// End Record Node Value  //////////////////////////
    ///////////////////////////////////////////////////////////////////////////  

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// Start XML Node Values  //////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Returns the node value. Input is an XML node and the tag name
    getNodeValueTagName(i_node, i_xml_tag)
    {	
        return i_node.getElementsByTagName(i_xml_tag)[0].childNodes[0].nodeValue;
        
    } // getNodeValueTagName

    // Returns the node value. Input is an XML node 
    getNodeValue(i_node)
    {	
        return i_node.childNodes[0].nodeValue;
        
    } // getNodeValue

    // Sets a node value. Input is an XML node, the tag name and the node value
    setNodeValue(i_node, i_xml_tag, i_node_value)
    {	
        i_node.getElementsByTagName(i_xml_tag)[0].childNodes[0].nodeValue = i_node_value;
        
    } // setNodeValue

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// End XML Node Values  ////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////
    ///////////////////////// Start Not Set Values  ///////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Returns true if the node value is set
    nodeValueIsSet(i_node_value)
    {
        if (i_node_value == this.m_not_yet_set_node_value)
        {
            return false;
        }
        else
        {
            return true;
        }
        
    } // nodeValueIsSet

    // Returns empty string if i_node_value is equal to m_not_yet_set_node_value
    removeFlagNodeValueNotSet(i_node_value)
    {
        if (!this.nodeValueIsSet(i_node_value))
        {
            return "";
        }
        
        return i_node_value; 
        
    } // removeFlagNodeValueNotSet

    // Return flag (string) g_not_yet_set_node_value if input string is empty
    setFlagNodeValueIsNotSetForEmptyString(i_node_value)
    {
        var trimmed_node_value = i_node_value.trim();
        
        if (trimmed_node_value.length == 0)
        {
            return this.m_not_yet_set_node_value;
        }
        
        return i_node_value;

    } // setFlagNodeValueIsNotSetForEmptyString

    ///////////////////////////////////////////////////////////////////////////////////////////
    ///////////////////////// End Not Set Values  /////////////////////////////////////////////
    ///////////////////////////////////////////////////////////////////////////////////////////

    ///////////////////////////////////////////////////////////////////////////
    /////// Start Utility Functions ///////////////////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

    // Returns the XML jazz guests file name and path
    getXmlJazzGuestsFileName()
    {
        var ret_file_name = '';

        var level_xml_str = '';

        if (0 == this.m_n_level_xml)
        {
            level_xml_str = 'XML/';
        }
        else if (1 == this.m_n_level_xml)
        {
            level_xml_str = '../XML/';
        }
        else if (2 == this.m_n_level_xml)
        {
            level_xml_str = '../../XML/';
        }
        else if (3 == this.m_n_level_xml)
        {
            level_xml_str = '../../../XML/';
        }
        else
        {
            alert("JazzGuestsXml.getXmlJazzGuestsFileName i_n_level= " + 
            this.m_n_level_xml.toString() + " not between 0 and 3");

            return ret_file_name;
        }

        if (this.m_b_update_xml)
        {
            var level_uploaded_str = level_xml_str.replace('XML', 'JazzGuests') + 'Uploaded/';
            ret_file_name = level_uploaded_str + 'JazzGuestsUploaded.xml';
        }
        else
        {
            ret_file_name = level_xml_str + 'JazzGuests.xml';
        }

        if (!JazzGuestsXml.execApplicationOnServer())
        {
            var level_test_str = '';

            if (2 == this.m_n_level_xml)
            {
                level_test_str = '../';
            }
            else if (3 == this.m_n_level_xml)
            {
                level_test_str = '../../';
            }

            if (this.m_b_update_xml)
            {
                return level_test_str + this.m_xml_file_name_upload_local;
            }
            else
            {
                return level_test_str + this.m_xml_file_name_local;
            }   
        }        

        return ret_file_name;

    } // getXmlJazzGuestsFileName

    // Check that the season program XML object is set
    checkJazzGuestsXml()
    {      
        if (null == this.getXmlObject())
        {
            alert("JazzGuestsXml.checkJazzGuestsXml Jazz guests XML object is null");

            return false;
        }	
        else
        {
            return true;
        }
        
    } // checkJazzGuestsXml

    // Returns true if the application runs on the server
    static execApplicationOnServer()
    {
        var current_base = window.location.href;

        var server_url = 'jazzliveaarau.ch';

        var index_url = current_base.indexOf(server_url);

        if (index_url >= 0) 
        {
            return true;
        }
        else
        {
            return false;
        }

    } // execApplicationOnServer    

    ///////////////////////////////////////////////////////////////////////////
    /////// End Utility Functions /////////////////////////////////////////////
    ///////////////////////////////////////////////////////////////////////////

} // JazzGuestsXml

// Class defining the tags of the XML jazz guest file
class JazzGuestsTags 
{
    // Creates the instance of the class
    constructor() 
    {
        this.m_tag_guests = "HomepageJazzGuests";
        this.m_tag_guest = "JazzGuest";
        this.m_tag_guest_year = "JazzGuestYear";
        this.m_tag_guest_month = "JazzGuestMonth";
        this.m_tag_guest_day = "JazzGuestDay";
        this.m_tag_guest_band = "JazzGuestBand";
        this.m_tag_guest_musicians = "JazzGuestMusicians";
        this.m_tag_guest_header = "JazzGuestHeader";
        this.m_tag_guest_text = "JazzGuestText";
        this.m_tag_guest_names = "JazzGuestNames";
        this.m_tag_guest_remark = "JazzGuestRemark";
        this.m_tag_guest_file_name = "JazzGuestFileName";
        this.m_tag_guest_file_type = "JazzGuestFileType";
        this.m_tag_guest_avatar = "JazzGuestAvatar";
        this.m_tag_guest_email = "JazzGuestEmail";
        this.m_tag_guest_telephone = "JazzGuestTelephone";
        this.m_tag_guest_status = "JazzGuestStatus";
        this.m_tag_guest_publish = "JazzGuestPublish";
        this.m_tag_guest_number = "JazzGuestRegNumber";

    } // constructor

    // Get member variable functions
    // =============================

    getGuest(){return this.m_tag_guest;} 
    getGuestYear(){return this.m_tag_guest_year;} 
    getGuestMonth(){return this.m_tag_guest_month;} 
    getGuestDay(){return this.m_tag_guest_day;} 
    getGuestBand(){return this.m_tag_guest_band;} 
    getGuestMusicians(){return this.m_tag_guest_musicians;} 
    getGuestHeader(){return this.m_tag_guest_header;} 
    getGuestText(){return this.m_tag_guest_text;} 
    getGuestNames(){return this.m_tag_guest_names;} 
    getGuestRemark(){return this.m_tag_guest_remark;} 
    getGuestFileName(){return this.m_tag_guest_file_name;}
    getGuestFileType(){return this.m_tag_guest_file_type;}
    getGuestAvatar(){return this.m_tag_guest_avatar;}
    getGuestEmail(){return this.m_tag_guest_email;}
    getGuestTelephone(){return this.m_tag_guest_telephone;} 
    getGuestStatus(){return this.m_tag_guest_status;}
    getGuestPublish(){return this.m_tag_guest_publish;}
    getGuestRegNumber(){return this.m_tag_guest_number;}

} // JazzGuestsTags

